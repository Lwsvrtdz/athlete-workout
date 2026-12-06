import { describe, expect, it } from 'vitest'
import { isDirectVideo, parseYouTube, youTubeEmbedUrl } from '../utils/video'

describe('parseYouTube', () => {
  it('parses shorts as vertical videos', () => {
    expect(parseYouTube('https://www.youtube.com/shorts/OTGC3Yj_LVQ')).toEqual({ id: 'OTGC3Yj_LVQ', vertical: true })
  })

  it('parses watch, youtu.be and embed links', () => {
    const expected = { id: '5PoEksoJNaw', vertical: false }
    expect(parseYouTube('https://www.youtube.com/watch?v=5PoEksoJNaw&t=10s')).toEqual(expected)
    expect(parseYouTube('https://youtu.be/5PoEksoJNaw?si=abc')).toEqual(expected)
    expect(parseYouTube('https://www.youtube.com/embed/5PoEksoJNaw')).toEqual(expected)
  })

  it('returns null for non-YouTube or malformed links', () => {
    expect(parseYouTube('https://vimeo.com/123456')).toBeNull()
    expect(parseYouTube('https://www.youtube.com/watch?v=short')).toBeNull()
    expect(parseYouTube('not a url')).toBeNull()
  })

  it('builds a privacy-friendly embed url', () => {
    expect(youTubeEmbedUrl('5PoEksoJNaw')).toContain('youtube-nocookie.com/embed/5PoEksoJNaw')
  })
})

describe('isDirectVideo', () => {
  it('recognizes local and absolute video files', () => {
    expect(isDirectVideo('/warmup/A.mp4')).toBe(true)
    expect(isDirectVideo('https://cdn.example.com/clip.webm?v=1')).toBe(true)
    expect(isDirectVideo('/warmup/A.mov')).toBe(true)
  })

  it('rejects non-video urls', () => {
    expect(isDirectVideo('/warmup/A.txt')).toBe(false)
    expect(isDirectVideo('https://www.youtube.com/shorts/OTGC3Yj_LVQ')).toBe(false)
  })
})
