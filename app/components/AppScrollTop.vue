<script setup lang="ts">
/** Distance du bas de page à partir de laquelle le bouton apparaît. */
const THRESHOLD = 200

const visible = ref(false)

function update() {
  const { scrollHeight, clientHeight } = document.documentElement
  // rien à remonter sur une page qui ne défile presque pas
  visible.value = window.scrollY > THRESHOLD && window.scrollY + clientHeight >= scrollHeight - THRESHOLD
}

useEventListener('scroll', update, { passive: true })
useEventListener('resize', update, { passive: true })
onMounted(update)
// une nouvelle page n'a pas la même hauteur
useNuxtApp().hook('page:finish', () => {
  nextTick(update)
})

function toTop() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="opacity-0 translate-y-3"
    leave-active-class="transition duration-200"
    leave-to-class="opacity-0 translate-y-3"
  >
    <UButton
      v-if="visible"
      icon="i-lucide-arrow-up"
      aria-label="Remonter en haut de la page"
      size="xl"
      class="fixed bottom-6 right-4 sm:right-6 z-40 rounded-full shadow-lg cursor-pointer"
      @click="toTop"
    />
  </Transition>
</template>
