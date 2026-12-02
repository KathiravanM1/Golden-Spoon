import mongoose from 'mongoose'
import { SiteContent } from './models/SiteContent.js'
import { defaultContent } from './defaultContent.js'
import { validateContent } from './contentValidation.js'

const CONTENT_KEY = 'public'
let cachedContent = structuredClone(defaultContent)

function normalizeDocument(document) {
  const menu = document.menu || defaultContent.menu
  const fallbackImages = menu.images?.length ? menu.images : defaultContent.menu.images
  const recipes = document.recipes || defaultContent.recipes
  const recipeImages = recipes.images?.length ? recipes.images : defaultContent.recipes.images
  const categories = (menu.categories || []).map((category, categoryIndex) => ({
    ...category,
    items: (category.items || []).map((item, itemIndex) => {
      const fallbackImage = fallbackImages[(categoryIndex * 3 + itemIndex) % fallbackImages.length]
      return {
        ...item,
        image: item.image?.src
          ? { ...item.image, alt: item.image.alt || item.name }
          : { ...fallbackImage, alt: item.name },
      }
    }),
  }))

  return {
    story: document.story || defaultContent.story,
    menu: { ...menu, images: fallbackImages, categories },
    recipes: { ...recipes, images: recipeImages },
    signature: { ...defaultContent.signature, ...(document.signature || {}) },
    about: document.about || defaultContent.about,
    contacts: { ...defaultContent.contacts, ...(document.contacts || {}) },
  }
}

cachedContent = normalizeDocument(defaultContent)

function cacheDocument(document) {
  cachedContent = normalizeDocument(document)
  return structuredClone(cachedContent)
}

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    console.warn('MONGODB_URI is missing. Public content will use the built-in defaults until MongoDB is configured.')
    return
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
    await SiteContent.updateOne(
      { key: CONTENT_KEY },
      { $setOnInsert: { key: CONTENT_KEY, ...defaultContent } },
      { upsert: true },
    )
    const document = await SiteContent.findOne({ key: CONTENT_KEY }).lean()
    if (document) cacheDocument(document)
    console.info('Connected to MongoDB and initialized site content.')
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
    console.warn('The site can still display its built-in content, but publishing requires MongoDB.')
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

export async function readContent() {
  if (!isDatabaseConnected()) return structuredClone(cachedContent)
  const document = await SiteContent.findOne({ key: CONTENT_KEY }).lean()
  return document ? cacheDocument(document) : structuredClone(cachedContent)
}

export async function publishContent(value) {
  if (!isDatabaseConnected()) {
    const error = new Error('MongoDB is not connected. Check MONGODB_URI and restart the server.')
    error.status = 503
    throw error
  }

  let content
  try {
    content = validateContent(value)
  } catch (error) {
    error.status = 400
    throw error
  }
  const document = await SiteContent.findOneAndUpdate(
    { key: CONTENT_KEY },
    { $set: content, $setOnInsert: { key: CONTENT_KEY } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  ).lean()

  return cacheDocument(document)
}

export function databaseReadyState() {
  return mongoose.connection.readyState
}
