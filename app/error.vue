<script setup lang="ts">
import type { NuxtError } from '#app'

useHead({
  htmlAttrs: {
    lang: 'fr'
  }
})

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error?.statusCode === 404)

const title = computed(() => isNotFound.value ? 'Page introuvable' : 'Une erreur est survenue')
const description = computed(() => isNotFound.value
  ? 'La page que vous cherchez n\'existe pas ou a été déplacée. Vérifiez l\'adresse ou retournez vers les sections principales du portfolio.'
  : 'Un problème est survenu de notre côté. Réessayez dans quelques instants ou retournez à l\'accueil.')

useSeoMeta({
  title: () => title.value,
  description: () => description.value
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <UApp :toaster="{ position: 'top-right', progress: false }">
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader :links="navLinks" />

      <UMain>
        <UPage>
          <UPageSection :ui="{ container: 'py-16 sm:py-24 lg:py-28' }">
            <div class="flex flex-col items-center text-center">
              <p class="text-7xl sm:text-8xl font-bold tracking-tight text-highlighted">
                {{ error?.statusCode || 404 }}
              </p>

              <h1 class="mt-6 text-3xl sm:text-4xl font-bold text-highlighted">
                {{ title }}
              </h1>
              <p class="mt-3 max-w-md text-muted">
                {{ description }}
              </p>

              <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
                <AppButton
                  label="Retour à l'accueil"
                  icon="i-lucide-arrow-left"
                  size="lg"
                  @click="goHome"
                />
                <AppButton
                  label="Me contacter"
                  icon="i-lucide-mail"
                  color="neutral"
                  variant="outline"
                  size="lg"
                  to="/contact"
                />
              </div>
            </div>
          </UPageSection>
        </UPage>
      </UMain>

      <AppFooter />
    </UContainer>
  </UApp>
</template>
