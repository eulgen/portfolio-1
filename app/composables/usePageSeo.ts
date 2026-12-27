/** Adresse publique du site : NUXT_PUBLIC_SITE_URL, sinon celle de la requête. */
export function useSiteUrl() {
  const configured = useRuntimeConfig().public.siteUrl
  return (configured || useRequestURL().origin).replace(/\/$/, '')
}

/** Titre, description, adresse canonique et aperçu de partage d'une page publique. */
export function usePageSeo(page: { title: string, description: string }) {
  const siteUrl = useSiteUrl()
  const url = `${siteUrl}${useRoute().path.replace(/(.)\/$/, '$1')}`
  const image = `${siteUrl}/og.jpg`

  useSeoMeta({
    title: page.title,
    description: page.description,
    ogType: 'website',
    ogLocale: 'fr_FR',
    ogSiteName: 'Portfolio de Brice Tchuengwe Ndengwe',
    ogTitle: page.title,
    ogDescription: page.description,
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: page.title,
    twitterCard: 'summary_large_image',
    twitterTitle: page.title,
    twitterDescription: page.description,
    twitterImage: image
  })

  useHead({ link: [{ rel: 'canonical', href: url }] })
}
