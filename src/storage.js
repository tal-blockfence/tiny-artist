const KEY = 'tiny-artist-paintings'

export function getPaintings() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export function savePainting(painting) {
  const paintings = getPaintings()
  const idx = paintings.findIndex((p) => p.id === painting.id)
  if (idx >= 0) {
    paintings[idx] = painting
  } else {
    paintings.unshift(painting)
  }
  localStorage.setItem(KEY, JSON.stringify(paintings))
}

export function deletePainting(id) {
  const updated = getPaintings().filter((p) => p.id !== id)
  localStorage.setItem(KEY, JSON.stringify(updated))
}
