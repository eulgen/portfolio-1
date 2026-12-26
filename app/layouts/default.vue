<script setup lang="ts">
const portfolio = await usePortfolio()

// « Page - Nom » : le nom vient du profil
useHead({
  titleTemplate: (title) => {
    const name = portfolio.value.profile.fullName
    if (!title || !name) return title || name
    return title.includes(name) ? title : `${title} - ${name}`
  }
})
const unavailable = useState<boolean>('portfolio-unavailable')

// 503 : les moteurs de recherche ne doivent pas indexer la page d'indisponibilité
if (import.meta.server && unavailable.value) {
  setResponseStatus(useRequestEvent()!, 503)
}

// l'échec a eu lieu pendant le rendu serveur : on le signale à l'arrivée dans le navigateur
const { $notify } = useNuxtApp()
onMounted(() => {
  if (unavailable.value) $notify(errorMessage(503), 'error')
})

const retrying = ref(false)
async function retry() {
  retrying.value = true
  await refreshNuxtData('portfolio')
  retrying.value = false
}
</script>

<template>
  <div>
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader :links="navLinks" />
      <UPageSection v-if="unavailable">
        <div class="flex flex-col items-center gap-4 text-center">
          <UIcon
            name="i-lucide-cloud-off"
            class="size-10 text-muted"
          />
          <h1 class="text-2xl font-bold text-highlighted">
            Contenu indisponible
          </h1>
          <p class="max-w-md text-muted">
            Le serveur ne répond pas pour le moment. Réessayez dans quelques instants.
          </p>
          <AppButton
            label="Réessayer"
            icon="i-lucide-refresh-cw"
            :loading="retrying"
            @click="retry"
          />
        </div>
      </UPageSection>
      <slot v-else />
      <AppFooter />
    </UContainer>
    <AppScrollTop />
  </div>
</template>
