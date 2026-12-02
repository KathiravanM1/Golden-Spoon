import { useEffect, useState } from 'react'
import { apiRequest } from './api.js'
import { ImageField } from './components/ImageField.jsx'
import { tw } from './tw.js'

const sections = [
  { id: 'about', label: 'About Us', note: 'Manager and crew' },
  { id: 'story', label: 'Story', note: 'Discover Us' },
  { id: 'menu', label: 'Menu', note: 'Photos and dishes' },
  { id: 'recipes', label: 'Recipes', note: 'Photo gallery' },
  { id: 'signature', label: 'Signature dishes', note: 'Featured plates' },
  { id: 'contacts', label: 'Contact', note: 'Location and social links' },
]

const defaultSignatureContent = {
  script: 'Our Signature',
  bold: 'DISHES',
  subtitle: 'The plates our guests come back for.',
  dishes: [],
}

function normalizeAdminContent(content = {}) {
  const signature = content.signature || {}
  return {
    ...content,
    signature: {
      ...defaultSignatureContent,
      ...signature,
      dishes: Array.isArray(signature.dishes) ? signature.dishes : [],
    },
  }
}

function signatureMatches(sent, saved) {
  if (!sent || !saved || !Array.isArray(saved.dishes)) return false
  const clean = (value) => (value || '').trim()
  if (clean(sent.script) !== clean(saved.script)
    || clean(sent.bold) !== clean(saved.bold)
    || clean(sent.subtitle) !== clean(saved.subtitle)
    || sent.dishes.length !== saved.dishes.length) return false

  return sent.dishes.every((dish, index) => {
    const savedDish = saved.dishes[index]
    return savedDish
      && clean(dish.name) === clean(savedDish.name)
      && clean(dish.description) === clean(savedDish.description)
      && clean(dish.price) === clean(savedDish.price)
      && clean(dish.tag) === clean(savedDish.tag)
      && clean(dish.image?.src) === clean(savedDish.image?.src)
      && clean(dish.image?.alt) === clean(savedDish.image?.alt)
  })
}

function Field({ label, value, onChange, multiline = false, rows = 4, placeholder = '', required = false, type = 'text' }) {
  const Input = multiline ? 'textarea' : 'input'
  return (
    <label className={tw(`field${multiline ? ' field--wide' : ''}`)}>
      <span>{label}</span>
      <Input
        className={tw(multiline ? 'field-textarea' : 'field-input')}
        value={value || ''}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={multiline ? undefined : type}
        required={required}
        rows={multiline ? rows : undefined}
      />
    </label>
  )
}

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onLogin(username, password)
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className={tw("login-page")}>
      <section className={tw("login-card")}>
        <div className={tw('login-brand-mark')} aria-hidden="true">
          <svg viewBox="0 0 24 32">
            <ellipse cx="12" cy="8.5" rx="7.5" ry="8" fill="currentColor" />
            <path d="M12 16.5v13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
        <p className={tw("eyebrow")}>Golden Spoon</p>
        <h1>Content studio</h1>
        <p className={tw("login-copy")}>Sign in to update your About Us, Story, Menu, and Recipes sections.</p>
        <form onSubmit={submit} className={tw("login-form")}>
          <Field label="Username" value={username} onChange={setUsername} placeholder="Admin username" required />
          <label className={tw("field")}>
            <span>Password</span>
            <input
              type="password"
              className={tw('field-input')}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Admin password"
              required
            />
          </label>
          {error && <p className={tw("notice notice--error")} role="alert">{error}</p>}
          <button className={tw("button button--primary button--full")} disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </section>
    </main>
  )
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className={tw("section-heading")}>
      <p className={tw("eyebrow")}>{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function StoryEditor({ data, updateField, updateImage, addImage, removeImage }) {
  return (
    <>
      <SectionHeading eyebrow="Discover Us" title="Story section">
        Edit the text and photos shown in the Story section of the website.
      </SectionHeading>
      <div className={tw("panel")}>
        <div className={tw("field-grid")}>
          <Field label="Small heading" value={data.script} onChange={(value) => updateField('script', value)} />
          <Field label="Main title" value={data.bold} onChange={(value) => updateField('bold', value)} />
          <Field label="Button label" value={data.cta} onChange={(value) => updateField('cta', value)} />
          <Field label="Story text" value={data.paragraph} onChange={(value) => updateField('paragraph', value)} multiline rows={6} />
        </div>
      </div>
      <div className={tw("panel panel--plain")}>
        <div className={tw("panel-heading")}>
          <div><h3>Story photos</h3><p>Add, replace, remove, and describe the photos in the Story section.</p></div>
          <span className={tw("count-pill")}>{data.images.length} photos</span>
          <button type="button" className={tw("button button--secondary button--small")} onClick={addImage} disabled={data.images.length >= 12}>Add photo</button>
        </div>
        <div className={tw("image-grid image-grid--two")}>
          {data.images.map((image, index) => (
            <ImageField
              key={`story-${index}`}
              label={`Photo ${index + 1}`}
              section="story"
              image={image}
              onChange={(nextImage) => updateImage(index, nextImage)}
              onRemove={data.images.length > 1 ? () => removeImage(index) : undefined}
            />
          ))}
        </div>
      </div>
    </>
  )
}

function MenuEditor({ data, updateField, updateImage, updateCategory, removeCategory, addCategory, updateItem, removeItem, addItem, addImage, removeImage }) {
  return (
    <>
      <SectionHeading eyebrow="Food and drink" title="Menu section">
        Update the menu introduction, gallery photos, categories, and each dish’s image, description, and price.
      </SectionHeading>
      <div className={tw("panel")}>
        <div className={tw("field-grid")}>
          <Field label="Small heading" value={data.script} onChange={(value) => updateField('script', value)} />
          <Field label="Main title" value={data.bold} onChange={(value) => updateField('bold', value)} />
          <Field label="Button label" value={data.cta} onChange={(value) => updateField('cta', value)} />
          <Field label="Menu introduction" value={data.paragraph} onChange={(value) => updateField('paragraph', value)} multiline rows={6} />
        </div>
      </div>
      <div className={tw("panel panel--plain")}>
        <div className={tw("panel-heading")}>
          <div><h3>Menu photos</h3><p>These images appear in the menu section gallery.</p></div>
          <button type="button" className={tw("button button--secondary button--small")} onClick={addImage} disabled={data.images.length >= 12}>Add photo</button>
        </div>
        <div className={tw("image-grid")}>
          {data.images.map((image, index) => (
            <ImageField
              key={`menu-${index}`}
              label={`Photo ${index + 1}`}
              section="menu"
              image={image}
              onChange={(nextImage) => updateImage(index, nextImage)}
              onRemove={data.images.length > 1 ? () => removeImage(index) : undefined}
            />
          ))}
        </div>
      </div>
      <div className={tw("panel panel--plain")}>
        <div className={tw("panel-heading")}>
          <div><h3>Full menu</h3><p>Manage the categories and dishes shown when visitors open the full menu.</p></div>
          <button type="button" className={tw("button button--secondary button--small")} onClick={addCategory} disabled={data.categories.length >= 30}>Add category</button>
        </div>
        <div className={tw("category-list")}>
          {data.categories.map((category, categoryIndex) => (
            <section className={tw("category-card")} key={`category-${categoryIndex}`}>
              <div className={tw("category-card__heading")}>
                <Field
                  label="Category name"
                  value={category.name}
                  onChange={(value) => updateCategory(categoryIndex, { name: value })}
                />
                <button type="button" className={tw("text-button danger")} onClick={() => removeCategory(categoryIndex)} disabled={data.categories.length <= 1}>
                  Remove category
                </button>
              </div>
              <div className={tw("dish-list")}>
                {category.items.map((item, itemIndex) => (
                  <article className={tw("dish-card")} key={`item-${categoryIndex}-${itemIndex}`}>
                    <div className={tw("dish-row")}>
                      <Field label="Dish name" value={item.name} onChange={(value) => updateItem(categoryIndex, itemIndex, { name: value })} />
                      <Field label="Price" value={item.price} onChange={(value) => updateItem(categoryIndex, itemIndex, { price: value })} placeholder="e.g. £12.00" />
                      <Field label="Description" value={item.description} onChange={(value) => updateItem(categoryIndex, itemIndex, { description: value })} />
                      <button type="button" className={tw("text-button danger dish-remove")} onClick={() => removeItem(categoryIndex, itemIndex)}>Remove dish</button>
                    </div>
                    <ImageField
                      compact
                      label={`${item.name || 'Dish'} image`}
                      section="menu"
                      image={item.image}
                      onChange={(image) => updateItem(categoryIndex, itemIndex, { image })}
                    />
                  </article>
                ))}
              </div>
              <button type="button" className={tw("text-button add-item")} onClick={() => addItem(categoryIndex)} disabled={category.items.length >= 60}>＋ Add dish</button>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

function RecipesEditor({ data, updateField, updateImage, addImage, removeImage }) {
  return (
    <>
      <SectionHeading eyebrow="Kitchen gallery" title="Recipes section">
        Upload and arrange the recipe photos shown in the Recipes gallery.
      </SectionHeading>
      <div className={tw("panel")}>
        <div className={tw("field-grid")}>
          <Field label="Small heading" value={data.script} onChange={(value) => updateField('script', value)} />
          <Field label="Main title" value={data.bold} onChange={(value) => updateField('bold', value)} />
        </div>
      </div>
      <div className={tw("panel panel--plain")}>
        <div className={tw("panel-heading")}>
          <div><h3>Recipe photos</h3><p>Add, replace, remove, and describe the images shown on the website.</p></div>
          <button type="button" className={tw("button button--secondary button--small")} onClick={addImage}>Add photo</button>
        </div>
        <div className={tw("image-grid")}>
          {data.images.map((image, index) => (
            <ImageField
              key={`recipe-${index}`}
              label={`Photo ${index + 1}`}
              section="recipes"
              image={image}
              onChange={(nextImage) => updateImage(index, nextImage)}
              onRemove={data.images.length > 1 ? () => removeImage(index) : undefined}
            />
          ))}
        </div>
      </div>
    </>
  )
}

function SignatureEditor({ data = defaultSignatureContent, updateField, updateDish, addDish, removeDish }) {
  const dishes = Array.isArray(data?.dishes) ? data.dishes.filter(Boolean) : []

  return (
    <>
      <SectionHeading eyebrow="Featured plates" title="Our Signature Dishes">
        Edit the section heading and manage the featured dishes. Each dish can have a photo, description, price, and label.
      </SectionHeading>

      <div className={tw('panel')}>
        <div className={tw('field-grid')}>
          <Field label="Small heading" value={data?.script} onChange={(value) => updateField('script', value)} />
          <Field label="Main title" value={data?.bold} onChange={(value) => updateField('bold', value)} />
          <Field label="Subtitle" value={data?.subtitle} onChange={(value) => updateField('subtitle', value)} multiline rows={2} />
        </div>
      </div>

      <div className={tw('panel panel--plain')}>
        <div className={tw('panel-heading')}>
          <div><h3>Signature dishes</h3><p>Add, edit, or remove the featured dishes shown on the homepage.</p></div>
          <button type="button" className={tw('button button--secondary button--small')} onClick={addDish} disabled={dishes.length >= 24}>Add dish</button>
        </div>
        {dishes.length === 0 ? (
          <p className="m-0 rounded-lg bg-[#f8f5f1] p-4 text-xs leading-[1.6] text-[#7e7972]">No signature dishes yet. Add a dish and upload its photo to show it on the homepage.</p>
        ) : (
          <div className={tw('category-list')}>
            {dishes.map((dish, index) => (
              <article className={tw('category-card')} key={`signature-${index}`}>
                <div className={tw('category-card__heading')}>
                  <Field label="Dish name" value={dish.name} onChange={(value) => updateDish(index, { name: value })} placeholder="Dish name" required />
                  <button type="button" className={tw('text-button danger')} onClick={() => removeDish(index)}>Remove dish</button>
                </div>
                <div className={`${tw('field-grid')} mt-4`}>
                  <Field label="Price" value={dish.price} onChange={(value) => updateDish(index, { price: value })} placeholder="e.g. ₹450" />
                  <Field label="Card label (optional)" value={dish.tag} onChange={(value) => updateDish(index, { tag: value })} placeholder="Guest favourite" />
                  <Field label="Description" value={dish.description} onChange={(value) => updateDish(index, { description: value })} multiline rows={3} />
                </div>
                <div className="mt-4">
                  <ImageField
                    compact
                    label={`${dish.name || 'Dish'} photo`}
                    section="signature"
                    image={dish.image || { src: '', alt: '' }}
                    onChange={(image) => updateDish(index, { image })}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function AboutEditor({
  data,
  updateField,
  updateAboutImage,
  updateManager,
  addManager,
  removeManager,
  updateValue,
  addValue,
  removeValue,
  updateCrewMember,
  addCrewMember,
  removeCrewMember,
}) {
  const crew = Array.isArray(data.crew) ? data.crew : []
  const values = Array.isArray(data.values) ? data.values : []
  const manager = data.manager || {}
  const managerExists = Boolean(manager.name || manager.role || manager.image?.src)

  return (
    <>
      <SectionHeading eyebrow="Our people" title="About Us page">
        Add, edit, and remove the About Us copy, values, manager profile, and crew profiles shown on the website.
      </SectionHeading>

      <div className={tw('panel')}>
        <div className={tw('field-grid')}>
          <Field label="Small heading" value={data.script} onChange={(value) => updateField('script', value)} />
          <Field label="Main title" value={data.bold} onChange={(value) => updateField('bold', value)} />
          <Field label="Introduction" value={data.intro} onChange={(value) => updateField('intro', value)} multiline rows={4} />
          <Field label="Our journey" value={data.journey} onChange={(value) => updateField('journey', value)} multiline rows={5} />
          <Field label="Closing text" value={data.closing} onChange={(value) => updateField('closing', value)} multiline rows={3} />
        </div>
      </div>

      <div className={tw('panel panel--plain')}>
        <div className={tw('panel-heading')}>
          <div><h3>About Us photo</h3><p>Replace the main image shown on the About Us page.</p></div>
        </div>
        <div className="max-w-[620px]">
          <ImageField
            label="About Us image"
            section="about"
            image={data.image || { src: '', alt: '' }}
            onChange={updateAboutImage}
          />
        </div>
      </div>

      <div className={tw('panel panel--plain')}>
        <div className={tw('panel-heading')}>
          <div><h3>What we value</h3><p>Add, edit, or remove the values shown on the About Us page.</p></div>
          <button type="button" className={tw('button button--secondary button--small')} onClick={addValue} disabled={values.length >= 12}>Add value</button>
        </div>
        {values.length === 0 ? (
          <p className="m-0 rounded-lg bg-[#f8f5f1] p-4 text-xs leading-[1.6] text-[#7e7972]">No values added yet.</p>
        ) : (
          <div className={tw('category-list')}>
            {values.map((value, index) => (
              <article className={tw('category-card')} key={`value-${index}`}>
                <div className={tw('category-card__heading')}>
                  <Field label="Value title" value={value.title} onChange={(next) => updateValue(index, { title: next })} required />
                  <button type="button" className={tw('text-button danger')} onClick={() => removeValue(index)}>Remove value</button>
                </div>
                <div className="mt-4">
                  <Field label="Description" value={value.text} onChange={(next) => updateValue(index, { text: next })} multiline rows={3} required />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className={tw('panel')}>
        <div className={tw('panel-heading')}>
          <div><h3>Restaurant manager</h3><p>Add or update the manager’s name, role, and portrait.</p></div>
          {managerExists ? (
            <button type="button" className={tw('text-button danger')} onClick={removeManager}>Remove manager</button>
          ) : (
            <button type="button" className={tw('button button--secondary button--small')} onClick={addManager}>Add manager</button>
          )}
        </div>
        {managerExists && (
          <>
            <div className={tw('field-grid')}>
              <Field label="Manager name" value={manager.name} onChange={(value) => updateManager('name', value)} placeholder="Manager full name" />
              <Field label="Manager role" value={manager.role} onChange={(value) => updateManager('role', value)} placeholder="Restaurant Manager" />
            </div>
            <div className="mt-4 max-w-[620px]">
              <ImageField
                compact
                label="Manager portrait (optional)"
                section="manager"
                image={manager.image || { src: '', alt: '' }}
                onChange={(image) => updateManager('image', image)}
              />
            </div>
          </>
        )}
      </div>

      <div className={tw('panel panel--plain')}>
        <div className={tw('panel-heading')}>
          <div><h3>Golden Spoon crew</h3><p>Add each team member’s name, role, introduction, and portrait. Their photo appears beside their details on the website.</p></div>
          <button type="button" className={tw('button button--secondary button--small')} onClick={addCrewMember} disabled={crew.length >= 40}>
            Add crew member
          </button>
        </div>

        {crew.length === 0 ? (
          <p className="m-0 rounded-lg bg-[#f8f5f1] p-4 text-xs leading-[1.6] text-[#7e7972]">
            No crew profiles yet. Add a team member, then publish your changes to show them on the About Us page.
          </p>
        ) : (
          <div className={tw('category-list')}>
            {crew.map((member, index) => (
              <article className={tw('category-card')} key={`crew-${index}`}>
                <div className={tw('category-card__heading')}>
                  <Field
                    label="Full name"
                    value={member.name}
                    onChange={(value) => updateCrewMember(index, { name: value })}
                    placeholder="Team member name"
                    required
                  />
                  <button type="button" className={tw('text-button danger')} onClick={() => removeCrewMember(index)}>
                    Remove member
                  </button>
                </div>

                <div className={`${tw('field-grid')} mt-4`}>
                  <Field
                    label="Role"
                    value={member.role}
                    onChange={(value) => updateCrewMember(index, { role: value })}
                    placeholder="e.g. Host, Cook, Server"
                    required
                  />
                  <Field
                    label="Introduction"
                    value={member.bio}
                    onChange={(value) => updateCrewMember(index, { bio: value })}
                    placeholder="A short introduction for guests"
                    multiline
                    rows={3}
                  />
                </div>

                <div className="mt-4">
                  <ImageField
                    compact
                    label={`${member.name || 'Crew member'} portrait`}
                    section="crew"
                    image={member.image || { src: '', alt: '' }}
                    onChange={(image) => updateCrewMember(index, { image })}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function ContactsEditor({ data, updateField }) {
  return (
    <>
      <SectionHeading eyebrow="Visit and connect" title="Contact details">
        Add the restaurant location, map links, Instagram page, and Google review page. These details appear on the public website after publishing.
      </SectionHeading>

      <div className={tw('panel')}>
        <div className={tw('panel-heading')}>
          <div><h3>Restaurant location</h3><p>The address entered here is shown on the Visit Us section and used to build the directions link.</p></div>
        </div>
        <div className={tw('field-grid')}>
          <Field label="Section heading" value={data.heading} onChange={(value) => updateField('heading', value)} placeholder="Find us online" />
          <Field label="Phone number" value={data.phone} onChange={(value) => updateField('phone', value)} placeholder="+91 00000 00000" />
          <Field label="Exact address" value={data.address} onChange={(value) => updateField('address', value)} placeholder="Street, area, city, postal code" multiline rows={3} />
          <Field label="Google Maps directions URL (optional)" value={data.directionsUrl} onChange={(value) => updateField('directionsUrl', value)} placeholder="https://maps.google.com/..." type="url" />
          <Field label="Map embed URL (optional)" value={data.mapEmbedUrl} onChange={(value) => updateField('mapEmbedUrl', value)} placeholder="https://www.google.com/maps/embed?..." type="url" />
        </div>
      </div>

      <div className={tw('panel')}>
        <div className={tw('panel-heading')}>
          <div><h3>Social pages</h3><p>Paste the public page URLs visitors should open.</p></div>
        </div>
        <div className={tw('field-grid')}>
          <Field label="Instagram page URL" value={data.instagramUrl} onChange={(value) => updateField('instagramUrl', value)} placeholder="https://www.instagram.com/your-page/" type="url" />
          <Field label="Google review page URL" value={data.googleReviewUrl} onChange={(value) => updateField('googleReviewUrl', value)} placeholder="https://g.page/r/.../review" type="url" />
        </div>
      </div>
    </>
  )
}

function Dashboard({ content, setContent, username, onLogout, databaseConnected, imageKitConfigured }) {
  const [activeSection, setActiveSection] = useState('about')
  const [dirty, setDirty] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function updateSection(section, update) {
    setContent((previous) => ({
      ...previous,
      [section]: {
        ...previous[section],
        ...(typeof update === 'function' ? update(previous[section]) : update),
      },
    }))
    setDirty(true)
    setMessage('')
    setError('')
  }

  function updateField(section, field, value) {
    updateSection(section, { [field]: value })
  }

  function updateImage(section, index, image) {
    updateSection(section, (current) => ({
      images: current.images.map((entry, entryIndex) => entryIndex === index ? image : entry),
    }))
  }

  function addImage(section) {
    updateSection(section, (current) => ({ images: [...current.images, { src: '', alt: '' }] }))
  }

  function removeImage(section, index) {
    updateSection(section, (current) => ({ images: current.images.filter((_entry, entryIndex) => entryIndex !== index) }))
  }

  function updateManager(field, value) {
    updateSection('about', (about) => ({
      manager: { ...(about.manager || {}), [field]: value },
    }))
  }

  function addManager() {
    updateSection('about', { manager: { name: '', role: 'Restaurant Manager', image: { src: '', alt: '' } } })
  }

  function removeManager() {
    updateSection('about', { manager: { name: '', role: '', image: undefined } })
  }

  function updateAboutImage(image) {
    updateSection('about', { image })
  }

  function updateValue(index, patch) {
    updateSection('about', (about) => ({
      values: (about.values || []).map((value, valueIndex) => valueIndex === index ? { ...value, ...patch } : value),
    }))
  }

  function addValue() {
    updateSection('about', (about) => ({
      values: [...(about.values || []), { title: '', text: '' }],
    }))
  }

  function removeValue(index) {
    updateSection('about', (about) => ({
      values: (about.values || []).filter((_value, valueIndex) => valueIndex !== index),
    }))
  }

  function updateCrewMember(index, patch) {
    updateSection('about', (about) => ({
      crew: about.crew.map((member, memberIndex) => memberIndex === index ? { ...member, ...patch } : member),
    }))
  }

  function addCrewMember() {
    updateSection('about', (about) => ({
      crew: [...about.crew, { name: '', role: '', bio: '', image: { src: '', alt: '' } }],
    }))
  }

  function removeCrewMember(index) {
    updateSection('about', (about) => ({
      crew: about.crew.filter((_member, memberIndex) => memberIndex !== index),
    }))
  }

  function updateCategory(index, patch) {
    updateSection('menu', (menu) => ({
      categories: menu.categories.map((category, categoryIndex) => categoryIndex === index ? { ...category, ...patch } : category),
    }))
  }

  function addCategory() {
    updateSection('menu', (menu) => ({ categories: [...menu.categories, { name: '', items: [] }] }))
  }

  function removeCategory(index) {
    updateSection('menu', (menu) => ({ categories: menu.categories.filter((_category, categoryIndex) => categoryIndex !== index) }))
  }

  function updateItem(categoryIndex, itemIndex, patch) {
    updateSection('menu', (menu) => ({
      categories: menu.categories.map((category, currentCategoryIndex) => currentCategoryIndex === categoryIndex
        ? { ...category, items: category.items.map((item, currentItemIndex) => currentItemIndex === itemIndex ? { ...item, ...patch } : item) }
        : category),
    }))
  }

  function addItem(categoryIndex) {
    updateSection('menu', (menu) => ({
      categories: menu.categories.map((category, index) => index === categoryIndex
        ? { ...category, items: [...category.items, { name: '', description: '', price: '', image: { src: '', alt: '' } }] }
        : category),
    }))
  }

  function removeItem(categoryIndex, itemIndex) {
    updateSection('menu', (menu) => ({
      categories: menu.categories.map((category, index) => index === categoryIndex
        ? { ...category, items: category.items.filter((_item, currentItemIndex) => currentItemIndex !== itemIndex) }
        : category),
    }))
  }

  function updateSignatureDish(index, patch) {
    updateSection('signature', (signature) => ({
      dishes: (signature?.dishes || []).map((dish, dishIndex) => dishIndex === index ? { ...dish, ...patch } : dish),
    }))
  }

  function addSignatureDish() {
    updateSection('signature', (signature) => ({
      dishes: [...(signature?.dishes || []), { name: '', description: '', price: '', tag: '', image: { src: '', alt: '' } }],
    }))
  }

  function removeSignatureDish(index) {
    updateSection('signature', (signature) => ({
      dishes: (signature?.dishes || []).filter((_dish, dishIndex) => dishIndex !== index),
    }))
  }

  async function publish() {
    setPublishing(true)
    setError('')
    setMessage('')
    try {
      const result = await apiRequest('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify(content),
      })
      if (!signatureMatches(content.signature, result.content?.signature)) {
        throw new Error('The server did not save the Signature Dishes content. Restart the backend server to load the latest content model, then publish again.')
      }
      setContent(normalizeAdminContent(result.content))
      setDirty(false)
      setMessage(`Published at ${new Date(result.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Changes are live on the website.`)
    } catch (publishError) {
      setError(publishError.message)
    } finally {
      setPublishing(false)
    }
  }

  const activeMeta = sections.find((section) => section.id === activeSection)

  return (
    <div className={tw("admin-shell")}>
      <header className={tw("topbar")}>
        <a className={tw("admin-brand")} href="#top" aria-label="Golden Spoon admin home">
          <span className={tw("brand-mark")} aria-hidden="true">
            <svg viewBox="0 0 24 32">
              <ellipse cx="12" cy="8.5" rx="7.5" ry="8" fill="currentColor" />
              <path d="M12 16.5v13" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span>
          <span><strong className="block font-admin-display text-[17px] font-semibold max-[560px]:text-[15px]">Golden Spoon</strong><small className="mt-0.5 block text-[11px] uppercase tracking-[0.07em] text-[#7e7972] max-[560px]:text-[9px]">Content studio</small></span>
        </a>
        <div className={tw("topbar-actions")}>
          <span className={tw(`save-state${dirty ? ' save-state--dirty' : !databaseConnected ? ' save-state--offline' : ''}`)}>
            <i />{dirty ? 'Unpublished changes' : databaseConnected ? 'Published content' : 'MongoDB offline'}
          </span>
          <button type="button" className={tw("button button--primary")} onClick={publish} disabled={publishing || !dirty || !databaseConnected}>
            {publishing ? 'Publishing…' : 'Publish changes'}
          </button>
          <button type="button" className={tw("account-button")} onClick={onLogout} title={`Sign out ${username}`}>
            <span className={tw("avatar")}>{username.slice(0, 1).toUpperCase()}</span>
            <span className={tw("account-name")}>{username}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <div className={tw("workspace")} id="top">
        <aside className={tw("sidebar")} aria-label="Content sections">
          <p className={tw("sidebar-label")}>Manage content</p>
          <nav className="grid gap-[5px] max-[760px]:flex max-[760px]:gap-[6px] max-[760px]:overflow-x-auto">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                className={tw(`nav-item${activeSection === section.id ? ' nav-item--active' : ''}`)}
                onClick={() => setActiveSection(section.id)}
              >
                <span className={tw("nav-item__icon")} aria-hidden="true">{section.id === 'story' ? '✦' : section.id === 'menu' ? '≋' : '▧'}</span>
                <span><strong className="block text-[13px] font-bold">{section.label}</strong><small className="mt-[3px] block text-[11px] text-[#908981] max-[760px]:hidden">{section.note}</small></span>
                {activeSection === section.id && <span className={tw("nav-item__arrow")} aria-hidden="true">›</span>}
              </button>
            ))}
          </nav>
          <div className={tw("sidebar-bottom")}>
            <span className={tw(`sidebar-dot${databaseConnected ? '' : ' sidebar-dot--off'}`)} />
            {databaseConnected ? 'MongoDB connected' : 'MongoDB not connected'}
          </div>
        </aside>

        <main className={tw("editor")}>
          <div className={tw("editor-topline")}>
            <div className={tw("breadcrumb")}>Content <span>/</span> {activeMeta.label}</div>
            <a className={tw("preview-link")} href="/" target="_blank" rel="noreferrer">View website <span aria-hidden="true">↗</span></a>
          </div>
          {!databaseConnected && (
            <div className={tw("notice notice--warning")} role="status">
              MongoDB is not connected. Update <code>MONGODB_URI</code> in <code>server/.env</code> and restart the server to publish changes.
            </div>
          )}
          {!imageKitConfigured && (
            <div className={tw("notice notice--warning")} role="status">
              Add your ImageKit public key, private key, and URL endpoint to <code>server/.env</code> to enable image uploads.
            </div>
          )}
          {error && <div className={tw("notice notice--error")} role="alert">{error}</div>}
          {message && <div className={tw("notice notice--success")} role="status">{message}</div>}
          {activeSection === 'about' && (
            <AboutEditor
              data={content.about}
              updateField={(field, value) => updateField('about', field, value)}
              updateAboutImage={updateAboutImage}
              updateManager={updateManager}
              addManager={addManager}
              removeManager={removeManager}
              updateValue={updateValue}
              addValue={addValue}
              removeValue={removeValue}
              updateCrewMember={updateCrewMember}
              addCrewMember={addCrewMember}
              removeCrewMember={removeCrewMember}
            />
          )}
          {activeSection === 'story' && (
            <StoryEditor
              data={content.story}
              updateField={(field, value) => updateField('story', field, value)}
              updateImage={(index, image) => updateImage('story', index, image)}
              addImage={() => addImage('story')}
              removeImage={(index) => removeImage('story', index)}
            />
          )}
          {activeSection === 'menu' && (
            <MenuEditor
              data={content.menu}
              updateField={(field, value) => updateField('menu', field, value)}
              updateImage={(index, image) => updateImage('menu', index, image)}
              updateCategory={updateCategory}
              removeCategory={removeCategory}
              addCategory={addCategory}
              updateItem={updateItem}
              removeItem={removeItem}
              addItem={addItem}
              addImage={() => addImage('menu')}
              removeImage={(index) => removeImage('menu', index)}
            />
          )}
          {activeSection === 'recipes' && (
            <RecipesEditor
              data={content.recipes}
              updateField={(field, value) => updateField('recipes', field, value)}
              updateImage={(index, image) => updateImage('recipes', index, image)}
              addImage={() => addImage('recipes')}
              removeImage={(index) => removeImage('recipes', index)}
            />
          )}
          {activeSection === 'signature' && (
            <SignatureEditor
              data={content.signature}
              updateField={(field, value) => updateField('signature', field, value)}
              updateDish={updateSignatureDish}
              addDish={addSignatureDish}
              removeDish={removeSignatureDish}
            />
          )}
          {activeSection === 'contacts' && (
            <ContactsEditor
              data={content.contacts}
              updateField={(field, value) => updateField('contacts', field, value)}
            />
          )}
          <div className={tw("publish-note")}>
            <span className={tw("publish-note__icon")} aria-hidden="true">✓</span>
            <p className={tw('publish-note-copy')}><strong>Ready to publish?</strong><br />Publishing updates these sections on the live website right away.</p>
          <button type="button" className={tw('text-button publish-note-button')} onClick={publish} disabled={publishing || !dirty || !databaseConnected}>
              {publishing ? 'Publishing…' : 'Publish now →'}
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  const [authState, setAuthState] = useState('checking')
  const [content, setContent] = useState(null)
  const [username, setUsername] = useState('admin')
  const [serviceStatus, setServiceStatus] = useState({ databaseConnected: false, imageKitConfigured: false })

  useEffect(() => {
    let alive = true
    async function checkSession() {
      try {
        const session = await apiRequest('/api/admin/session')
        const [result, status] = await Promise.all([
          apiRequest('/api/admin/content'),
          apiRequest('/api/health'),
        ])
        if (!alive) return
        setUsername(session.username)
        setContent(normalizeAdminContent(result.content))
        setServiceStatus(status)
        setAuthState('dashboard')
      } catch {
        if (alive) setAuthState('login')
      }
    }
    checkSession()
    return () => { alive = false }
  }, [])

  async function signIn(user, password) {
    await apiRequest('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username: user, password }),
    })
    const [result, status] = await Promise.all([
      apiRequest('/api/admin/content'),
      apiRequest('/api/health'),
    ])
    setUsername(user)
    setContent(normalizeAdminContent(result.content))
    setServiceStatus(status)
    setAuthState('dashboard')
  }

  async function signOut() {
    await apiRequest('/api/admin/logout', { method: 'POST' }).catch(() => {})
    setAuthState('login')
    setContent(null)
  }

  if (authState === 'checking') {
    return <main className={tw("loading-page")}><span className={tw("loader")} /> Checking admin session…</main>
  }
  if (authState === 'login') return <Login onLogin={signIn} />
  if (!content) return <main className={tw("loading-page")}><span className={tw("loader")} /> Loading content…</main>
  return (
    <Dashboard
      content={content}
      setContent={setContent}
      username={username}
      onLogout={signOut}
      databaseConnected={serviceStatus.databaseConnected}
      imageKitConfigured={serviceStatus.imageKitConfigured}
    />
  )
}
