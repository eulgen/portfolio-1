<script setup lang="ts">
/**
 * Bouton unique du site : enveloppe UButton et affiche un loader au clic.
 * - Lien interne : loader jusqu'à la fin de la navigation.
 * - Handler @click asynchrone (renvoie une Promise) : loader jusqu'à sa résolution.
 * - Liens externes / nouvel onglet / mailto / tel / téléchargement : pas de loader.
 * - Une prop `loading` fournie par la page reste prioritaire (ex. envoi de formulaire).
 */
defineOptions({ inheritAttrs: false })

const attrs = useAttrs()
const route = useRoute()
const router = useRouter()

const navigating = ref(false)

watch(() => route.fullPath, () => {
  navigating.value = false
})

function onClick(event: MouseEvent) {
  const to = attrs.to
  if (typeof to !== 'string' || attrs.target || attrs.download !== undefined || attrs.disabled) return
  if (!to.startsWith('/') || event.defaultPrevented) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button > 0) return

  const target = router.resolve(to)
  if (target.path === route.path) return

  navigating.value = true
}

const bindings = computed(() => ({
  loadingAuto: true,
  ...attrs,
  loading: Boolean(attrs.loading) || navigating.value
}))
</script>

<template>
  <UButton
    v-bind="bindings"
    @click="onClick"
  >
    <template
      v-for="(_, name) in $slots"
      #[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData || {}"
      />
    </template>
  </UButton>
</template>
