import mongoose from 'mongoose'

const { Schema, model } = mongoose

const imageSchema = new Schema({
  src: { type: String, required: true, trim: true },
  alt: { type: String, default: '', trim: true, maxlength: 180 },
}, { _id: false })

const menuItemSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, default: '', trim: true, maxlength: 300 },
  price: { type: String, default: '', trim: true, maxlength: 30 },
  image: { type: imageSchema, required: true },
}, { _id: false })

const categorySchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  items: { type: [menuItemSchema], default: [] },
}, { _id: false })

const signatureDishSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, default: '', trim: true, maxlength: 1000 },
  price: { type: String, default: '', trim: true, maxlength: 30 },
  tag: { type: String, default: '', trim: true, maxlength: 60 },
  image: { type: imageSchema, required: true },
}, { _id: false })

const signatureSchema = new Schema({
  script: { type: String, default: 'Our Signature', trim: true, maxlength: 80 },
  bold: { type: String, default: 'DISHES', trim: true, maxlength: 80 },
  subtitle: { type: String, default: '', trim: true, maxlength: 500 },
  dishes: { type: [signatureDishSchema], default: [] },
}, { _id: false })

const aboutValueSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  text: { type: String, required: true, trim: true, maxlength: 600 },
}, { _id: false })

const crewMemberSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  bio: { type: String, default: '', trim: true, maxlength: 1000 },
  image: { type: imageSchema, required: true },
}, { _id: false })

const managerSchema = new Schema({
  name: { type: String, default: '', trim: true, maxlength: 100 },
  role: { type: String, default: '', trim: true, maxlength: 100 },
  image: { type: imageSchema, default: undefined },
}, { _id: false })

const aboutSchema = new Schema({
  script: { type: String, default: '', maxlength: 80 },
  bold: { type: String, default: '', maxlength: 80 },
  image: { type: imageSchema, required: true },
  intro: { type: String, default: '', maxlength: 3000 },
  journey: { type: String, default: '', maxlength: 3000 },
  values: { type: [aboutValueSchema], default: [] },
  manager: { type: managerSchema, default: () => ({}) },
  crew: { type: [crewMemberSchema], default: [] },
  closing: { type: String, default: '', maxlength: 1000 },
}, { _id: false })

const contactsSchema = new Schema({
  heading: { type: String, default: 'Find us online', trim: true, maxlength: 80 },
  address: { type: String, default: '', trim: true, maxlength: 500 },
  phone: { type: String, default: '', trim: true, maxlength: 40 },
  instagramUrl: { type: String, default: '', trim: true, maxlength: 2048 },
  googleReviewUrl: { type: String, default: '', trim: true, maxlength: 2048 },
  mapEmbedUrl: { type: String, default: '', trim: true, maxlength: 2048 },
  directionsUrl: { type: String, default: '', trim: true, maxlength: 2048 },
}, { _id: false })

const siteContentSchema = new Schema({
  key: { type: String, required: true, unique: true, default: 'public' },
  story: {
    script: { type: String, required: true, maxlength: 80 },
    bold: { type: String, required: true, maxlength: 80 },
    paragraph: { type: String, required: true, maxlength: 3000 },
    cta: { type: String, required: true, maxlength: 80 },
    images: { type: [imageSchema], default: [] },
  },
  menu: {
    script: { type: String, required: true, maxlength: 80 },
    bold: { type: String, required: true, maxlength: 80 },
    paragraph: { type: String, required: true, maxlength: 3000 },
    cta: { type: String, required: true, maxlength: 80 },
    images: { type: [imageSchema], default: [] },
    categories: { type: [categorySchema], default: [] },
  },
  recipes: {
    script: { type: String, required: true, maxlength: 80 },
    bold: { type: String, required: true, maxlength: 80 },
    images: { type: [imageSchema], default: [] },
  },
  signature: { type: signatureSchema, required: true, default: () => ({}) },
  about: { type: aboutSchema, required: true },
  contacts: { type: contactsSchema, default: () => ({}) },
}, { timestamps: true, minimize: false })

export const SiteContent = model('SiteContent', siteContentSchema)
