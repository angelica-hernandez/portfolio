/**
 * Payload returns upload URLs prefixed with the server URL (e.g. http://localhost:3000/api/media/file/x.jpg).
 * next/image only allows those as same-site paths, so strip our own origin and keep the path.
 */
export function mediaSrc(url: string | null | undefined): string | null {
  if (!url) return null
  if (url.startsWith('/')) return url
  try {
    const parsed = new URL(url)
    return parsed.pathname.startsWith('/api/media/') ? parsed.pathname + parsed.search : url
  } catch {
    return url
  }
}
