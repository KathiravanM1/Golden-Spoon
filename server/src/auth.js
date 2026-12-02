import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'

const COOKIE_NAME = 'golden_spoon_admin'
const SESSION_MAX_AGE = 12 * 60 * 60 * 1000

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  }
}

function constantTimeEqual(candidate, expected) {
  const candidateBuffer = Buffer.from(candidate)
  const expectedBuffer = Buffer.from(expected)
  if (candidateBuffer.length !== expectedBuffer.length) return false
  return crypto.timingSafeEqual(candidateBuffer, expectedBuffer)
}

export function login(req, res) {
  const { ADMIN_USERNAME, ADMIN_PASSWORD, SESSION_SECRET } = process.env
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !SESSION_SECRET) {
    return res.status(503).json({ message: 'Admin credentials are not configured in server/.env.' })
  }

  const username = typeof req.body?.username === 'string' ? req.body.username : ''
  const password = typeof req.body?.password === 'string' ? req.body.password : ''
  const usernameMatches = constantTimeEqual(username, ADMIN_USERNAME)
  const passwordMatches = constantTimeEqual(password, ADMIN_PASSWORD)
  if (!usernameMatches || !passwordMatches) {
    return res.status(401).json({ message: 'The username or password is incorrect.' })
  }

  const token = jwt.sign({ sub: ADMIN_USERNAME, role: 'admin' }, SESSION_SECRET, { expiresIn: '12h' })
  res.cookie(COOKIE_NAME, token, cookieOptions())
  return res.json({ authenticated: true })
}

export function logout(_req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions())
  res.json({ authenticated: false })
}

export function requireAdmin(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME]
  const secret = process.env.SESSION_SECRET
  if (!token || !secret) return res.status(401).json({ message: 'Please sign in to continue.' })

  try {
    const payload = jwt.verify(token, secret)
    if (payload.role !== 'admin' || payload.sub !== process.env.ADMIN_USERNAME) {
      return res.status(401).json({ message: 'Please sign in to continue.' })
    }
    req.admin = { username: payload.sub }
    return next()
  } catch {
    return res.status(401).json({ message: 'Your session expired. Please sign in again.' })
  }
}

export function sameOrigin(req, res, next) {
  const origin = req.get('origin')
  if (!origin) return next()

  const allowed = new Set([
    process.env.CLIENT_ORIGIN,
    process.env.ADMIN_ORIGIN,
    `${req.protocol}://${req.get('host')}`,
  ].filter(Boolean))

  if (!allowed.has(origin)) return res.status(403).json({ message: 'Request origin is not allowed.' })
  return next()
}

