<script setup lang="ts">
const portfolio = await usePortfolio()
const { data: page } = await useAsyncData('index', () => {
  return queryCollection('index').first()
})
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true
  })
}

const seoTitle = computed(() => `${portfolio.value.profile.fullName} — ${portfolio.value.profile.role}`)

useSeoMeta({
  title: seoTitle,
  ogTitle: seoTitle,
  description: () => portfolio.value.profile.description,
  ogDescription: () => portfolio.value.profile.description,
  ogImage: () => portfolio.value.profile.photo
})
</script>

<template>
  <UPage v-if="page">
    <LandingHero :page />
    <UPageSection
      :ui="{
        container: 'pt-8! lg:grid lg:grid-cols-2 lg:gap-12'
      }"
    >
      <LandingAbout :page />
      <LandingWorkExperience :page />
    </UPageSection>
    <LandingSkills />
    <LandingProjects />
    <LandingTestimonials :page />
  </UPage>
</template>
