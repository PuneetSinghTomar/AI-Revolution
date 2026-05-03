const STORAGE_URL = 'https://integrations.emergentagent.com/objstore/api/v1/storage'

let storageKeyCache = null

export async function initStorage() {
  if (storageKeyCache) return storageKeyCache
  const res = await fetch(`${STORAGE_URL}/init`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ emergent_key: process.env.EMERGENT_LLM_KEY })
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`storage init failed: ${res.status} ${text}`)
  }
  const data = await res.json()
  storageKeyCache = data.storage_key
  return storageKeyCache
}

export async function putObject(path, buffer, contentType, retry = true) {
  const key = await initStorage()
  const res = await fetch(`${STORAGE_URL}/objects/${path}`, {
    method: 'PUT',
    headers: { 'X-Storage-Key': key, 'Content-Type': contentType || 'application/octet-stream' },
    body: buffer
  })
  if (res.status === 403 && retry) {
    storageKeyCache = null
    return putObject(path, buffer, contentType, false)
  }
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`put failed: ${res.status} ${text}`)
  }
  return res.json()
}

export async function getObject(path, retry = true) {
  const key = await initStorage()
  const res = await fetch(`${STORAGE_URL}/objects/${path}`, {
    headers: { 'X-Storage-Key': key }
  })
  if (res.status === 403 && retry) {
    storageKeyCache = null
    return getObject(path, false)
  }
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`get failed: ${res.status} ${text}`)
  }
  const ab = await res.arrayBuffer()
  return {
    buffer: Buffer.from(ab),
    contentType: res.headers.get('content-type') || 'application/octet-stream'
  }
}

const MIME_BY_EXT = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png',
  gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml',
  avif: 'image/avif'
}
export function mimeFromExt(ext) {
  return MIME_BY_EXT[(ext || '').toLowerCase()] || 'application/octet-stream'
}
