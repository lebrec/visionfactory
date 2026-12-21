export function getYouTubeId(url) {
  if (!url || typeof url !== 'string') return null
  const value = url.trim()
  if (/^[\w-]{11}$/.test(value)) return value
  const match = value.match(
    /(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  )
  return match ? match[1] : null
}
