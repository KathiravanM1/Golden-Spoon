import { upload } from '@imagekit/javascript'

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {})
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')

  const response = await fetch(path, {
    credentials: 'same-origin',
    ...options,
    headers,
  })
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(payload.message || `Request failed (${response.status}).`)
  return payload
}

export async function uploadImage(file, section, onProgress) {
  const auth = await apiRequest('/api/admin/imagekit/auth')
  return upload({
    ...auth,
    file,
    fileName: file.name,
    folder: `/golden-spoon/${section}`,
    onProgress,
  })
}
