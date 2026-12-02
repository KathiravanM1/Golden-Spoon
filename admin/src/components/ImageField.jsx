import { useRef, useState } from 'react'
import { uploadImage } from '../api.js'
import { tw } from '../tw.js'

export function ImageField({ label, section, image, onChange, onRemove, compact = false }) {
  const inputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const input = event.target
    setError('')

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Choose a JPG, PNG, or WebP image.')
      input.value = ''
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('Choose an image under 10 MB.')
      input.value = ''
      return
    }

    setUploading(true)
    setProgress(0)
    try {
      const result = await uploadImage(file, section, (eventProgress) => {
        if (eventProgress.total) {
          setProgress(Math.round((eventProgress.loaded / eventProgress.total) * 100))
        }
      })
      if (!result.url) throw new Error('ImageKit did not return an image URL.')
      onChange({ ...image, src: result.url })
    } catch (uploadError) {
      setError(uploadError.message || 'Image upload failed.')
    } finally {
      setUploading(false)
      input.value = ''
    }
  }

  return (
    <article className={tw(`image-card${compact ? ' image-card--compact' : ''}`)}>
      <div className={tw(`image-card__preview ${compact ? 'h-full min-h-[112px] max-[560px]:min-h-[150px]' : ''}`)}>
        {image?.src ? (
          <img className="block h-full w-full object-cover" src={image.src} alt={image.alt || ''} />
        ) : (
          <div className={tw("image-card__empty")}>Image preview</div>
        )}
        {uploading && (
          <div className={tw("image-card__progress")} role="status">
            <span>Uploading {progress}%</span>
            <progress value={progress} max="100" aria-label="Upload progress" className="block h-[3px] w-full overflow-hidden rounded-full bg-white/30 text-[#e6b58f] [appearance:none] [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-[#e6b58f] [&::-moz-progress-bar]:bg-[#e6b58f]" />
          </div>
        )}
      </div>
      <div className={tw(`image-card__body ${compact ? 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[14px] gap-y-[9px] max-[560px]:grid-cols-1 max-[560px]:p-2.5' : ''}`)}>
        <div className={tw(`image-card__topline ${compact ? 'col-span-full mb-0' : ''}`)}>
          <strong>{label}</strong>
          {onRemove && (
            <button type="button" className={tw("text-button danger")} onClick={onRemove} disabled={uploading}>
              Remove
            </button>
          )}
        </div>
        <label className={tw("field field--compact")}>
          <span>Image description</span>
          <input
            value={image?.alt || ''}
            className={tw('field-input')}
            onChange={(event) => onChange({ ...image, alt: event.target.value })}
            maxLength={180}
            placeholder="Describe the image"
          />
        </label>
        <div className={tw(`image-card__actions ${compact ? 'col-start-2 m-0 max-[560px]:col-start-1' : ''}`)}>
          <input
            ref={inputRef}
            className={tw("visually-hidden")}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
          />
          <button
            type="button"
            className={tw("button button--secondary button--small")}
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? 'Uploading…' : image?.src ? 'Replace image' : 'Upload image'}
          </button>
          {error && <span className={tw("field-error")} role="alert">{error}</span>}
        </div>
      </div>
    </article>
  )
}
