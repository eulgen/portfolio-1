<script setup lang="ts">
const portfolio = await usePortfolio()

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
  <UPage>
    <LandingHero />
    <UPageSection :ui="{ container: 'pt-8!' }">
      <LandingWorkExperience />
    </UPageSection>
    <LandingSkills />
    <LandingProjects />
  </UPage>
</template>
