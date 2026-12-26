<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()

const portfolio = await usePortfolio()
const items = computed(() => [...portfolio.value.experiences].sort((a, b) => b.start.localeCompare(a.start)))

function formatDate(dateInput: Date | string) {
  if (!dateInput) return ''
  const d = new Date(dateInput)
  if (isNaN(d.getTime())) return String(dateInput)
  return new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }).format(d)
}
</script>

<template>
  <UPageSection
    :title="page.experience.title"
    :ui="{
      container: 'p-0! gap-4 sm:gap-4',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium'
    }"
  >
    <template #description>
      <div class="flex flex-col gap-4">
        <p
          v-if="page.experience.description"
          class="text-sm text-muted text-left"
        >
          {{ page.experience.description }}
        </p>

        <!-- Timeline list -->
        <div class="relative border-l border-neutral-200 dark:border-neutral-800 ml-3 flex flex-col gap-6 pt-2">
          <Motion
            v-for="(experience, index) in items"
            :key="index"
            :initial="{ opacity: 0, x: -15 }"
            :while-in-view="{ opacity: 1, x: 0 }"
            :transition="{ delay: 0.1 * index, duration: 0.4 }"
            :in-view-options="{ once: true }"
            class="relative pl-6 group"
          >
            <!-- Bullet marker -->
            <span
              class="absolute -left-[7px] top-1 size-3 rounded-full border-2 border-white dark:border-neutral-900 transition-transform group-hover:scale-125"
              :style="{ backgroundColor: experience.color }"
            />

            <div class="flex flex-col gap-1 text-left">
              <!-- Date & Company -->
              <div class="flex items-center flex-wrap gap-2 text-xs text-muted">
                <span class="font-medium text-neutral-600 dark:text-neutral-400 capitalize">
                  {{ formatDate(experience.start) }}<template v-if="experience.current || experience.end"> – {{ experience.current ? 'Aujourd\'hui' : formatDate(experience.end) }}</template>
                </span>
                <span>•</span>
                <ULink
                  :to="experience.url && experience.url !== '#' ? experience.url : undefined"
                  :target="experience.url && experience.url !== '#' ? '_blank' : undefined"
                  class="inline-flex items-center gap-1.5 font-semibold hover:underline"
                  :style="{ color: experience.color }"
                >
                  <img
                    v-if="experience.logo && (experience.logo.includes('/') || experience.logo.includes('.'))"
                    :src="experience.logo"
                    :alt="experience.company"
                    class="size-5 rounded object-cover inline-block shadow-sm"
                  >
                  <UIcon
                    v-else-if="experience.logo"
                    :name="experience.logo"
                    class="size-4"
                  />
                  <span>{{ experience.company }}</span>
                </ULink>
              </div>

              <!-- Position -->
              <h4 class="text-sm lg:text-base font-medium text-highlighted">
                {{ experience.position }}
              </h4>
            </div>
          </Motion>
        </div>
      </div>
    </template>
  </UPageSection>
</template>
