<script setup lang="ts">
const portfolio = await usePortfolio()
const profile = computed(() => portfolio.value.profile)
const currentJob = computed(() => portfolio.value.experiences.find(e => e.current))

const title = 'À propos de moi'
const description = computed(() => profile.value.description)

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

defineOgImage('Portfolio', { title, description: description.value })
</script>

<template>
  <UPage
    class="space-y-10 sm:space-y-14 py-6 sm:py-10"
  >
    <!-- Hero Section Premium & Épurée -->
    <section class="relative overflow-hidden rounded-3xl bg-gradient-to-b from-neutral-100/80 via-neutral-50/40 to-transparent dark:from-neutral-900/90 dark:via-neutral-900/40 dark:to-transparent p-6 sm:p-10 lg:p-12 shadow-sm mb-10">
      <div class="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <!-- Photo Unique HD avec Glow Effect -->
        <div class="relative shrink-0 group">
          <div class="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-primary-500 via-sky-400 to-indigo-500 opacity-30 blur-lg transition duration-500 group-hover:opacity-75" />
          <img
            :src="profile.photo"
            :alt="profile.fullName"
            class="relative size-36 sm:size-44 lg:size-52 rounded-2xl ring-4 ring-white dark:ring-neutral-900 shadow-2xl object-cover"
          >
        </div>

        <!-- Content & Phrasing -->
        <div class="flex-1 text-center lg:text-left space-y-5">
          <!-- Badges de Status -->
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <UBadge
              v-if="profile.location"
              color="primary"
              variant="subtle"
              size="md"
              class="rounded-full px-3 py-1 gap-1.5 font-medium"
            >
              <UIcon
                name="i-lucide-map-pin"
                class="size-4"
              />
              <span>{{ profile.location }}</span>
            </UBadge>
            <UBadge
              v-if="currentJob"
              color="success"
              variant="soft"
              size="md"
              class="rounded-full px-3 py-1 gap-1.5 font-medium"
            >
              <UIcon
                name="i-lucide-briefcase"
                class="size-4"
              />
              <span>{{ currentJob.company }}</span>
            </UBadge>
          </div>

          <!-- Headline -->
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-700 dark:from-white dark:via-neutral-100 dark:to-neutral-300 bg-clip-text text-transparent">
            À propos de moi
          </h1>

          <!-- Compelling Pitch Text -->
          <p class="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl font-normal leading-relaxed">
            {{ profile.description }}
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-3">
            <AppButton
              to="/contact"
              color="primary"
              size="lg"
              icon="i-lucide-send"
              class="rounded-xl px-6 shadow-md hover:shadow-lg transition-all"
            >
              Me contacter
            </AppButton>
            <AppButton
              v-if="profile.cv"
              :to="profile.cv"
              target="_blank"
              external
              color="neutral"
              variant="outline"
              size="lg"
              icon="i-lucide-download"
              class="rounded-xl px-6"
            >
              Télécharger mon CV
            </AppButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom CTA Banner Gradient -->
    <section class="rounded-3xl bg-gradient-to-r from-primary-600/10 via-sky-500/10 to-indigo-600/10 dark:from-primary-950/40 dark:via-sky-950/30 dark:to-indigo-950/40 backdrop-blur-md p-8 sm:p-12 text-center space-y-6 shadow-sm">
      <h2 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white">
        Un projet d'envergure ou une collaboration en vue ?
      </h2>
      <p class="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto leading-relaxed">
        Transformons vos idées en applications robustes et évolutives. Discutons de vos besoins.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
        <AppButton
          to="/contact"
          color="primary"
          size="lg"
          icon="i-lucide-arrow-right"
          class="rounded-xl px-7 shadow-md"
        >
          Démarrer un échange
        </AppButton>
        <AppButton
          to="/projects"
          color="neutral"
          variant="ghost"
          size="lg"
          icon="i-lucide-folder-git-2"
          class="rounded-xl px-6"
        >
          Explorer mes projets
        </AppButton>
      </div>
    </section>
  </UPage>
</template>
