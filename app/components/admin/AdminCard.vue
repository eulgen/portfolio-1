<script setup lang="ts">
defineProps<{
  title?: string
  description?: string
  icon?: string
}>()
</script>

<template>
  <section class="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50">
    <header
      v-if="title || $slots.actions"
      class="flex items-start justify-between gap-4 mb-5"
    >
      <div class="flex items-center gap-3">
        <div
          v-if="icon"
          class="p-2.5 rounded-xl bg-primary/10 text-primary"
        >
          <UIcon
            :name="icon"
            class="size-5"
          />
        </div>
        <div>
          <h2 class="text-base font-semibold text-highlighted">
            {{ title }}
          </h2>
          <p
            v-if="description"
            class="text-xs text-muted mt-0.5"
          >
            {{ description }}
          </p>
        </div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <slot name="actions" />
      </div>
    </header>
    <slot />
  </section>
</template>
