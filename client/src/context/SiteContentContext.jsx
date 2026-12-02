import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

const storyImageAlt = [
  'Glass jar of grains with a metal scoop on burlap',
  'Small bowls and cups of spices and nuts on dark wood',
]

const fallbackContent = {
  story: {
    ...siteConfig.story,
    images: [
      { src: siteConfig.images.storyLeft, alt: storyImageAlt[0] },
      { src: siteConfig.images.storyRight, alt: storyImageAlt[1] },
    ],
  },
  menu: {
    ...siteConfig.menu,
    images: [0, 2, 3, 1].map((index) => ({
      src: siteConfig.images.menuGrid[index].src,
      alt: siteConfig.images.menuGrid[index].alt,
    })),
    categories: siteConfig.fullMenu.map((category) => ({
      name: category.category,
      items: category.items.map((item) => ({ ...item, description: '' })),
    })),
  },
  recipes: {
    ...siteConfig.recipes,
    images: [],
  },
  signature: {
    script: 'Our Signature',
    bold: 'DISHES',
    subtitle: 'The plates our guests come back for.',
    dishes: [],
  },
  reviews: {
    script: 'What Our Guests',
    bold: 'SAY',
    items: [
      {
        name: 'Sample Guest 1',
        rating: 5,
        text: 'The bulgogi was tender, full of flavor, and beautifully served. We had a wonderful dinner with warm, attentive service.',
        source: 'Sample review',
      },
      {
        name: 'Sample Guest 2',
        rating: 5,
        text: 'A lovely place for Korean food. The japchae was delicious, and the team made us feel welcome from the moment we arrived.',
        source: 'Sample review',
      },
      {
        name: 'Sample Guest 3',
        rating: 4,
        text: 'Great flavors and generous portions. We especially enjoyed sharing the grilled dishes and trying something new together.',
        source: 'Sample review',
      },
      {
        name: 'Sample Guest 4',
        rating: 5,
        text: 'Everything arrived fresh and tasty. The atmosphere was relaxed, and the staff were happy to help us choose from the menu.',
        source: 'Sample review',
      },
      {
        name: 'Sample Guest 5',
        rating: 5,
        text: 'A memorable meal with excellent Korean comfort food. We are already looking forward to coming back with more friends.',
        source: 'Sample review',
      },
    ],
  },
  hours: {
    script: 'Come',
    bold: 'VISIT US',
  },
  contacts: { ...siteConfig.contacts },
  about: {
    script: 'Our',
    bold: 'STORY',
    image: { src: siteConfig.images.spices, alt: 'Kitchen team preparing a dish at Golden Spoon' },
    intro: 'Golden Spoon began with a simple belief: good food brings people together. What started as [a small family kitchen] in [year] has grown into a place where every plate is made with care, fresh ingredients and a little bit of heart.',
    journey: 'We opened our doors in [City] with a handful of recipes passed down through [family / years of travel and cooking]. Today, our menu brings together [sushi, grilled favourites and fresh seasonal dishes], but the approach hasn\'t changed. We cook honestly, season generously and serve every guest like family.',
    values: [
      { title: 'Fresh, local ingredients', text: 'We buy from [local farms and suppliers] and prepare everything in-house, every day.' },
      { title: 'Made from scratch', text: 'Our sauces, marinades and stocks are made in our own kitchen, never from a packet.' },
      { title: 'Warm hospitality', text: 'You\'re a guest, not a table number. We want you to leave full and happy.' },
      { title: 'Made to share', text: 'Our dishes are meant for the middle of the table, to be passed around and talked over.' },
    ],
    manager: { name: '', role: '', image: undefined },
    crew: [],
    closing: 'Whether it\'s a quiet lunch, a family celebration or an order delivered to your door, we\'re glad you\'re here.',
  },
}

const SiteContentContext = createContext(fallbackContent)

function mergeContent(content) {
  return {
    story: { ...fallbackContent.story, ...content.story },
    menu: { ...fallbackContent.menu, ...content.menu },
    recipes: { ...fallbackContent.recipes, ...content.recipes },
    signature: { ...fallbackContent.signature, ...content.signature },
    reviews: { ...fallbackContent.reviews, ...content.reviews },
    hours: { ...fallbackContent.hours, ...content.hours },
    contacts: { ...fallbackContent.contacts, ...content.contacts },
    about: content.about ?? fallbackContent.about,
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(fallbackContent)

  useEffect(() => {
    const stream = new EventSource('/api/content/stream')
    stream.onmessage = (event) => {
      try {
        setContent(mergeContent(JSON.parse(event.data)))
      } catch {
        // Keep the last valid content if a stream message is malformed.
      }
    }
    return () => stream.close()
  }, [])

  const value = useMemo(() => content, [content])
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
}

export function useSiteContent() {
  return useContext(SiteContentContext)
}
