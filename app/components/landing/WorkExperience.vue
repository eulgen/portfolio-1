<script setup lang="ts">
import type { Experience } from '~/utils/adminTypes'

const portfolio = await usePortfolio()

// frise du plus récent au plus ancien
const items = computed(() => [...portfolio.value.experiences]
  .sort((a, b) => b.start.localeCompare(a.start)))

function format(date: string, options: Intl.DateTimeFormatOptions) {
  const d = new Date(date)
  if (isNaN(d.getTime())) return date
  const text = new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...options }).format(d)
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** « Juil. 2026 », « Juil. 2026 – Aujourd'hui » ou « Juil. 2026 – Mars 2027 ». */
function period({ start, end, current }: Experience) {
  const from = format(start, { month: 'short', year: 'numeric' })
  if (current) return `${from} – Aujourd'hui`
  return end ? `${from} – ${format(end, { month: 'short', year: 'numeric' })}` : from
}

const link = (url?: string) => url && url !== '#' ? url : undefined
const isImage = (logo: string) => logo.includes('/') || logo.includes('.')
</script>

<template>
  <UPageSection
    v-if="items.length"
    title="Expérience professionnelle"
    :ui="{
      container: 'p-0! gap-6 sm:gap-8',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium'
    }"
  >
    <ol class="text-left">
      <li
        v-for="(experience, index) in items"
        :key="experience.id"
      >
        <Motion
          :initial="{ opacity: 0, x: -15 }"
          :while-in-view="{ opacity: 1, x: 0 }"
          :transition="{ delay: 0.1 * index, duration: 0.4 }"
          :in-view-options="{ once: true }"
          class="group grid grid-cols-[3rem_1rem_1fr] sm:grid-cols-[4.5rem_1rem_1fr] gap-x-3 sm:gap-x-5"
        >
          <!-- Année -->
          <span class="pt-2.5 text-sm sm:text-lg font-bold tabular-nums text-highlighted">
            {{ experience.start.slice(0, 4) }}
          </span>

          <!-- Trait et point -->
          <div class="relative flex justify-center">
            <span
              class="absolute w-px bg-neutral-200 dark:bg-neutral-800"
              :class="[index === 0 ? 'top-5' : 'top-0', index === items.length - 1 ? 'h-5' : 'bottom-0']"
            />
            <span
              class="relative mt-3.5 size-3 rounded-full ring-4 ring-(--ui-bg) transition-transform group-hover:scale-125"
              :style="{ backgroundColor: experience.color }"
            />
          </div>

          <!-- Poste, entreprise et période -->
          <div
            class="flex items-start gap-3 sm:gap-4 min-w-0"
            :class="index === items.length - 1 ? '' : 'pb-8'"
          >
            <div
              v-if="experience.logo"
              class="shrink-0 size-10 sm:size-12 flex items-center justify-center overflow-hidden rounded-xl bg-white"
            >
              <img
                v-if="isImage(experience.logo)"
                :src="experience.logo"
                :alt="experience.company"
                class="size-full object-contain p-1"
              >
              <UIcon
                v-else
                :name="experience.logo"
                class="size-5"
                :style="{ color: experience.color }"
              />
            </div>

            <div class="flex flex-col gap-1 min-w-0">
              <h3 class="text-sm lg:text-base font-semibold text-highlighted">
                {{ experience.position }}
              </h3>
              <p class="flex items-center flex-wrap gap-x-2 text-xs sm:text-sm text-muted">
                <ULink
                  :to="link(experience.url)"
                  :target="link(experience.url) ? '_blank' : undefined"
                  class="font-medium"
                  :class="link(experience.url) ? 'hover:underline' : ''"
                  :style="{ color: experience.color }"
                >
                  {{ experience.company }}
                </ULink>
                <span>•</span>
                <span>{{ period(experience) }}</span>
              </p>
            </div>
          </div>
        </Motion>
      </li>
    </ol>
  </UPageSection>
</template>
