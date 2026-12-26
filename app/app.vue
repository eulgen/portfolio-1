<script setup lang="ts">
const colorMode = useColorMode()
const loading = usePageLoader()

// sans JavaScript, le loader ne disparaîtrait jamais : on le masque (rendu serveur uniquement)
if (import.meta.server) {
  useHead({ noscript: [{ innerHTML: '<style>.page-loader { display: none !important }</style>' }] })
}

const color = computed(() => colorMode.value === 'dark' ? '#020618' : 'white')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }
  ],
  htmlAttrs: {
    lang: 'fr'
  }
})

useSeoMeta({
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp :toaster="{ position: 'top-right', progress: false }">
    <!-- recouvre la page, qui se charge dessous, jusqu'à ce qu'elle soit complète -->
    <Transition
      leave-active-class="transition-opacity duration-300"
      leave-to-class="opacity-0"
    >
      <div
        v-if="loading"
        class="page-loader fixed inset-0 z-50 flex items-center justify-center bg-default"
      >
        <AppLoader />
      </div>
    </Transition>

    <NuxtLayout>
      <UMain class="relative">
        <NuxtPage />
      </UMain>
    </NuxtLayout>
  </UApp>
</template>
