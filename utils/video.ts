export interface YouTubeVideo {
  id: string
  vertical: boolean
}

const YOUTUBE_HOSTS = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtu.be'])
const VIDEO_ID = /^[\w-]{11}$/
const DIRECT_VIDEO = /\.(mp4|webm|ogg|mov)(\?.*)?$/i

export function parseYouTube(url: string): YouTubeVideo | null {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }
  if (!YOUTUBE_HOSTS.has(parsed.hostname)) return null

  const segments = parsed.pathname.split('/').filter(Boolean)
  let id: string | undefined
  let vertical = false

  if (parsed.hostname === 'youtu.be') {
    id = segments[0]
  } else if (segments[0] === 'watch') {
    id = parsed.searchParams.get('v') ?? undefined
  } else if (segments[0] === 'shorts') {
    id = segments[1]
    vertical = true
  } else if (segments[0] === 'embed' || segments[0] === 'live') {
    id = segments[1]
  }

  return id && VIDEO_ID.test(id) ? { id, vertical } : null
}

export function isDirectVideo(url: string): boolean {
  try {
    return DIRECT_VIDEO.test(new URL(url, 'https://example.invalid').pathname)
  } catch {
    return DIRECT_VIDEO.test(url)
  }
}

export function youTubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`
}
