import { defaultContent } from './defaultContent.js'

const MAX_MENU_IMAGES = 12
const MAX_CATEGORIES = 30
const MAX_ITEMS_PER_CATEGORY = 60
const MAX_CREW_MEMBERS = 40
const MAX_ABOUT_VALUES = 12

function text(value, label, maxLength, { required = true } = {}) {
  if (typeof value !== 'string') throw new Error(`${label} must be text.`)
  const result = value.trim()
  if (required && !result) throw new Error(`${label} is required.`)
  if (result.length > maxLength) throw new Error(`${label} must be ${maxLength} characters or fewer.`)
  return result
}

function image(value, label) {
  const src = text(value?.src, `${label} image URL`, 2048)
  let parsedUrl
  try {
    parsedUrl = new URL(src)
  } catch {
    throw new Error(`${label} needs a valid image URL.`)
  }
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error(`${label} image URL must use HTTP or HTTPS.`)
  }
  return {
    src,
    alt: text(value?.alt ?? '', `${label} image description`, 180, { required: false }),
  }
}

function optionalHttpUrl(value, label) {
  const result = text(value ?? '', label, 2048, { required: false })
  if (!result) return ''
  let parsedUrl
  try {
    parsedUrl = new URL(result)
  } catch {
    throw new Error(`${label} needs a valid URL.`)
  }
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error(`${label} must use HTTP or HTTPS.`)
  }
  return result
}

function images(value, label, { min = 1, max = 12 } = {}) {
  if (!Array.isArray(value) || value.length < min || value.length > max) {
    const range = min === max
      ? `exactly ${min}`
      : max === Infinity
        ? `at least ${min}`
        : `between ${min} and ${max}`
    throw new Error(`${label} needs ${range} images.`)
  }
  return value.map((entry, index) => image(entry, `${label} ${index + 1}`))
}

export function validateContent(value) {
  if (!value || typeof value !== 'object') throw new Error('Content must be an object.')
  const story = value.story || {}
  const menu = value.menu || {}
  const recipes = value.recipes || {}
  const signature = value.signature || {}
  const about = value.about || {}
  const contacts = value.contacts || {}
  const menuImages = images(menu.images, 'Menu', { min: 1, max: MAX_MENU_IMAGES })

  if (!Array.isArray(menu.categories) || menu.categories.length < 1 || menu.categories.length > MAX_CATEGORIES) {
    throw new Error(`Menu needs between 1 and ${MAX_CATEGORIES} categories.`)
  }

  const categories = menu.categories.map((category, categoryIndex) => {
    if (!Array.isArray(category?.items) || category.items.length > MAX_ITEMS_PER_CATEGORY) {
      throw new Error(`Menu category ${categoryIndex + 1} has too many items.`)
    }
    return {
      name: text(category.name, `Category ${categoryIndex + 1} name`, 80),
      items: category.items.map((item, itemIndex) => {
        const name = text(item?.name, `Item ${itemIndex + 1} name`, 100)
        const fallbackImage = menuImages[(categoryIndex * 3 + itemIndex) % menuImages.length]
        return {
          name,
          description: text(item?.description ?? '', `Item ${itemIndex + 1} description`, 300, { required: false }),
          price: text(item?.price ?? '', `Item ${itemIndex + 1} price`, 30, { required: false }),
          image: item?.image?.src
            ? image(item.image, `${name}`)
            : { ...fallbackImage, alt: name },
        }
      }),
    }
  })

  const aboutValues = about.values ?? defaultAboutValues()
  if (!Array.isArray(aboutValues) || aboutValues.length > MAX_ABOUT_VALUES) {
    throw new Error(`About Us needs no more than ${MAX_ABOUT_VALUES} values.`)
  }

  const crew = about.crew ?? []
  if (!Array.isArray(crew) || crew.length > MAX_CREW_MEMBERS) {
    throw new Error(`About Us can list up to ${MAX_CREW_MEMBERS} crew members.`)
  }

  return {
    story: {
      script: text(story.script, 'Story heading', 80),
      bold: text(story.bold, 'Story title', 80),
      paragraph: text(story.paragraph, 'Story text', 3000),
      cta: text(story.cta, 'Story button label', 80),
      images: images(story.images, 'Story', { min: 1, max: 12 }),
    },
    menu: {
      script: text(menu.script, 'Menu heading', 80),
      bold: text(menu.bold, 'Menu title', 80),
      paragraph: text(menu.paragraph, 'Menu introduction', 3000),
      cta: text(menu.cta, 'Menu button label', 80),
      images: menuImages,
      categories,
    },
    recipes: {
      script: text(recipes.script, 'Recipes heading', 80),
      bold: text(recipes.bold, 'Recipes title', 80),
      images: images(recipes.images, 'Recipes', { min: 1, max: Infinity }),
    },
    signature: {
      script: text(signature.script ?? defaultContent.signature.script, 'Signature heading', 80, { required: false }),
      bold: text(signature.bold ?? defaultContent.signature.bold, 'Signature title', 80, { required: false }),
      subtitle: text(signature.subtitle ?? defaultContent.signature.subtitle, 'Signature subtitle', 500, { required: false }),
      dishes: (() => {
        const dishes = signature.dishes ?? defaultContent.signature.dishes
        if (!Array.isArray(dishes) || dishes.length > 24) {
          throw new Error('Signature Dishes can contain up to 24 dishes.')
        }
        return dishes.map((dish, index) => ({
          name: text(dish?.name, `Signature dish ${index + 1} name`, 100),
          description: text(dish?.description ?? '', `Signature dish ${index + 1} description`, 1000, { required: false }),
          price: text(dish?.price ?? '', `Signature dish ${index + 1} price`, 30, { required: false }),
          tag: text(dish?.tag ?? '', `Signature dish ${index + 1} tag`, 60, { required: false }),
          image: image(dish?.image, `Signature dish ${index + 1}`),
        }))
      })(),
    },
    about: {
      script: text(about.script ?? defaultContent.about.script, 'About heading', 80, { required: false }),
      bold: text(about.bold ?? defaultContent.about.bold, 'About title', 80, { required: false }),
      image: about.image?.src ? image(about.image, 'About Us') : image(defaultContent.about.image, 'About Us'),
      intro: text(about.intro ?? defaultContent.about.intro, 'About introduction', 3000, { required: false }),
      journey: text(about.journey ?? defaultContent.about.journey, 'About journey', 3000, { required: false }),
      values: aboutValues.map((entry, index) => ({
        title: text(entry?.title, `About value ${index + 1} title`, 100),
        text: text(entry?.text, `About value ${index + 1} text`, 600),
      })),
      manager: {
        name: text(about.manager?.name ?? defaultContent.about.manager.name, 'Manager name', 100, { required: false }),
        role: text(about.manager?.role ?? defaultContent.about.manager.role, 'Manager role', 100, { required: false }),
        ...(about.manager?.image?.src ? { image: image(about.manager.image, 'Manager') } : {}),
      },
      crew: crew.map((member, index) => ({
        name: text(member?.name, `Crew member ${index + 1} name`, 100),
        role: text(member?.role, `Crew member ${index + 1} role`, 100),
        bio: text(member?.bio ?? '', `Crew member ${index + 1} bio`, 1000, { required: false }),
        image: image(member?.image, `Crew member ${index + 1}`),
      })),
      closing: text(about.closing ?? defaultContent.about.closing, 'About closing text', 1000, { required: false }),
    },
    contacts: {
      heading: text(contacts.heading ?? defaultContent.contacts.heading, 'Contacts heading', 80, { required: false }),
      address: text(contacts.address ?? '', 'Restaurant address', 500, { required: false }),
      phone: text(contacts.phone ?? '', 'Restaurant phone', 40, { required: false }),
      instagramUrl: optionalHttpUrl(contacts.instagramUrl, 'Instagram URL'),
      googleReviewUrl: optionalHttpUrl(contacts.googleReviewUrl, 'Google review URL'),
      mapEmbedUrl: optionalHttpUrl(contacts.mapEmbedUrl, 'Map embed URL'),
      directionsUrl: optionalHttpUrl(contacts.directionsUrl, 'Directions URL'),
    },
  }
}

function defaultAboutValues() {
  return defaultContent.about.values
}
