/** Pages publiques à référencer. Ajouter ici toute nouvelle page. */
const PAGES = ['/', '/projets', '/contact']

export default defineEventHandler((event) => {
  const siteUrl = (useRuntimeConfig(event).public.siteUrl || getRequestURL(event, { xForwardedHost: true, xForwardedProto: true }).origin).replace(/\/$/, '')
  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  const urls = PAGES.map(path => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
})
