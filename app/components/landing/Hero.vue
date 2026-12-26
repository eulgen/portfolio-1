<script setup lang="ts">
const portfolio = await usePortfolio()
const profile = computed(() => portfolio.value.profile)
const socials = computed(() => socialButtons(profile.value.socials))

// bandeau défilant : les images des projets, du plus récent au plus ancien
const images = computed(() => [...portfolio.value.projects]
  .sort((a, b) => b.start.localeCompare(a.start))
  .filter(p => p.image)
  .map(p => ({ src: p.image, alt: p.title })))
</script>

<template>
  <UPageHero
    :ui="{
      headline: 'flex items-center justify-center',
      title: 'text-shadow-md max-w-lg mx-auto',
      links: 'mt-4 flex-col justify-center items-center'
    }"
  >
    <template #headline>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.1
        }"
      >
        <img
          :src="profile.photo"
          :alt="profile.fullName"
          class="size-18 rounded-full object-cover ring ring-default ring-offset-3 ring-offset-bg"
        >
      </Motion>
    </template>

    <template #title>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.1
        }"
      >
        {{ profile.fullName }} — {{ profile.role }}
      </Motion>
    </template>

    <template #description>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.3
        }"
      >
        {{ profile.description }}
      </Motion>
    </template>

    <template #links>
      <Motion
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: 0.5
        }"
      >
        <div class="flex flex-wrap items-center justify-center gap-3">
          <AppButton
            label="Voir mes projets"
            to="/projects"
            size="lg"
            icon="i-lucide-arrow-right"
          />
          <AppButton
            v-if="profile.cv"
            label="Télécharger mon CV"
            :to="profile.cv"
            target="_blank"
            external
            color="neutral"
            variant="outline"
            size="lg"
            icon="i-lucide-download"
          />
          <AppButton
            label="Me contacter"
            to="/contact"
            color="neutral"
            variant="outline"
            size="lg"
            icon="i-lucide-mail"
          />
        </div>
      </Motion>

      <div class="gap-x-4 inline-flex mt-4">
        <Motion
          v-for="(link, index) of socials"
          :key="index"

          :initial="{
            scale: 1.1,
            opacity: 0,
            filter: 'blur(20px)'
          }"
          :animate="{
            scale: 1,
            opacity: 1,
            filter: 'blur(0px)'
          }"
          :transition="{
            duration: 0.6,
            delay: 0.5 + index * 0.1
          }"
        >
          <AppButton
            v-bind="{ size: 'md', color: 'neutral', variant: 'ghost', ...link }"
          />
        </Motion>
      </div>
    </template>

    <UMarquee
      v-if="images.length"
      pause-on-hover
      class="py-4 -mx-8 sm:-mx-12 lg:-mx-16 [--duration:30s]"
    >
      <Motion
        v-for="(img, index) in [...images, ...images]"
        :key="index"
        :initial="{
          scale: 1.1,
          opacity: 0,
          filter: 'blur(20px)'
        }"
        :animate="{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)'
        }"
        :transition="{
          duration: 0.6,
          delay: (index % 3) * 0.15
        }"
      >
        <div class="group relative overflow-hidden rounded-xl shadow-md border border-neutral-200/50 dark:border-neutral-800/50">
          <img
            :src="img.src"
            :alt="img.alt"
            width="280"
            height="210"
            class="w-70 rounded-xl aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-105"
            :class="index % 2 === 0 ? '-rotate-1' : 'rotate-1'"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
            <span class="text-xs text-white font-medium truncate">{{ img.alt }}</span>
          </div>
        </div>
      </Motion>
    </UMarquee>
  </UPageHero>
</template>
