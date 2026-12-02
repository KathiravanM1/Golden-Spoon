import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import ImageKit from '@imagekit/nodejs'
import { login, logout, requireAdmin, sameOrigin } from './auth.js'
import { databaseReadyState, publishContent, readContent } from './contentStore.js'

const app = express()
const directory = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(directory, '../..')
const clientDist = path.join(projectRoot, 'client', 'dist')
const adminDist = path.join(projectRoot, 'admin', 'dist')
const clientIndex = path.join(clientDist, 'index.html')
const adminIndex = path.join(adminDist, 'index.html')
const contentSubscribers = new Set()

const securityPolicy = {
  directives: {
    defaultSrc: ["'self'"],
    baseUri: ["'self'"],
    objectSrc: ["'none'"],
    scriptSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
    imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
    connectSrc: ["'self'", 'https://upload.imagekit.io', 'https://ik.imagekit.io'],
    frameSrc: ["'self'", 'https://www.openstreetmap.org', 'https://www.google.com', 'https://maps.google.com'],
    formAction: ["'self'"],
  },
}

app.disable('x-powered-by')
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1)
app.use(helmet({
  contentSecurityPolicy: securityPolicy,
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}))
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many sign-in attempts. Try again in 15 minutes.' },
})

app.get('/api/health', (_req, res) => {
  const { IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY, IMAGEKIT_URL_ENDPOINT } = process.env
  const imageKitConfigured = Boolean(
    IMAGEKIT_PRIVATE_KEY && IMAGEKIT_PUBLIC_KEY && IMAGEKIT_URL_ENDPOINT
      && !IMAGEKIT_PRIVATE_KEY.includes('placeholder')
      && !IMAGEKIT_PUBLIC_KEY.includes('placeholder')
      && !IMAGEKIT_URL_ENDPOINT.includes('your_imagekit_id'),
  )
  res.json({ ok: true, databaseConnected: databaseReadyState() === 1, imageKitConfigured })
})

app.get('/api/content', async (_req, res) => {
  res.json({ content: await readContent() })
})

app.get('/api/content/stream', async (_req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  })
  res.flushHeaders()

  const sendContent = (content) => res.write(`data: ${JSON.stringify(content)}\n\n`)
  let closed = false
  let keepAlive
  res.on('close', () => {
    closed = true
    clearInterval(keepAlive)
    contentSubscribers.delete(sendContent)
  })
  try {
    sendContent(await readContent())
  } catch {
    res.write('event: error\ndata: {"message":"Could not load site content."}\n\n')
  }

  if (!closed) {
    contentSubscribers.add(sendContent)
    keepAlive = setInterval(() => res.write(': keep-alive\n\n'), 20_000)
  }
})

app.get('/api/admin/session', requireAdmin, (req, res) => {
  res.json({ authenticated: true, username: req.admin.username })
})

app.post('/api/admin/login', sameOrigin, loginLimiter, login)
app.post('/api/admin/logout', sameOrigin, logout)

app.get('/api/admin/content', requireAdmin, async (_req, res) => {
  res.json({ content: await readContent() })
})

app.put('/api/admin/content', sameOrigin, requireAdmin, async (req, res) => {
  try {
    const content = await publishContent(req.body)
    for (const sendContent of contentSubscribers) sendContent(content)
    res.json({ content, publishedAt: new Date().toISOString() })
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message || 'Could not publish site content.' })
  }
})

app.get('/api/admin/imagekit/auth', requireAdmin, (_req, res) => {
  const { IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY, IMAGEKIT_URL_ENDPOINT } = process.env
  if (!IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_URL_ENDPOINT
    || IMAGEKIT_PRIVATE_KEY.includes('placeholder')
    || IMAGEKIT_PUBLIC_KEY.includes('placeholder')
    || IMAGEKIT_URL_ENDPOINT.includes('your_imagekit_id')) {
    return res.status(503).json({ message: 'Add your ImageKit keys and URL endpoint to server/.env before uploading.' })
  }

  try {
    const imagekit = new ImageKit({ privateKey: IMAGEKIT_PRIVATE_KEY })
    const authParams = imagekit.helper.getAuthenticationParameters()
    return res.json({ ...authParams, publicKey: IMAGEKIT_PUBLIC_KEY })
  } catch (error) {
    return res.status(503).json({ message: `ImageKit authentication is unavailable: ${error.message}` })
  }
})

if (fs.existsSync(adminIndex)) {
  app.use('/admin', express.static(adminDist, { index: false }))
  app.use('/admin', (req, res, next) => {
    if (req.method === 'GET') return res.sendFile(adminIndex)
    return next()
  })
}

if (fs.existsSync(clientIndex)) app.use(express.static(clientDist))

app.use((req, res) => {
  if (req.method === 'GET' && req.path.startsWith('/api/')) {
    return res.status(404).json({ message: 'API route not found.' })
  }
  if (req.method === 'GET' && !req.path.startsWith('/admin') && fs.existsSync(clientIndex)) {
    return res.sendFile(clientIndex)
  }
  return res.status(404).send('Not found.')
})

app.use((error, _req, res, _next) => {
  console.error(error)
  res.status(500).json({ message: 'An unexpected server error occurred.' })
})

export { app }
