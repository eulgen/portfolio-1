<script setup lang="ts">
const portfolio = await usePortfolio()

usePageSeo(SEO.home)

// données structurées : aident les moteurs à relier le nom, le métier et les profils
const siteUrl = useSiteUrl()
const person = computed(() => {
  const { fullName, role, photo, location, socials } = portfolio.value.profile
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': fullName,
    'jobTitle': role,
    'url': siteUrl,
    'image': photo ? new URL(photo, `${siteUrl}/`).href : undefined,
    'address': location || undefined,
    'sameAs': socials.map(s => s.url).filter(Boolean)
  }
})

useHead({
  script: () => person.value.name
    // « < » échappé : un texte du profil ne doit pas pouvoir fermer la balise
    ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(person.value).replace(/</g, '\\u003c') }]
    : []
})
</script>

<template>
  <UPage>
    <LandingHero />
    <UPageSection :ui="{ container: 'pt-8!' }">
      <LandingWorkExperience />
    </UPageSection>
    <LandingSkills />
    <LandingProjects />
  </UPage>
</template>
