export default defineEventHandler((event) => {
  const siteUrl = (useRuntimeConfig(event).public.siteUrl || getRequestURL(event, { xForwardedHost: true, xForwardedProto: true }).origin).replace(/\/$/, '')
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  // /admin et /login restent explorables : c'est leur en-tête "noindex" qui les écarte des résultats
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
})
