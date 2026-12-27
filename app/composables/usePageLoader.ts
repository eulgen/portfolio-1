/** Durée maximale du loader : une image lente ou cassée ne doit pas bloquer la page. */
const MAX_WAIT = 8000

/**
 * Affiche le loader au premier chargement et à chaque changement de page,
 * jusqu'à ce que les données et les images de la page soient là.
 */
export function usePageLoader() {
  // vrai dès le rendu serveur : le loader est déjà présent dans le HTML reçu
  const loading = useState('page-loading', () => true)
  if (import.meta.server) return loading

  const nuxtApp = useNuxtApp()
  let run = 0
  let timer: ReturnType<typeof setTimeout> | undefined

  function show() {
    run++
    loading.value = true
    clearTimeout(timer)
    timer = setTimeout(() => loading.value = false, MAX_WAIT)
  }

  async function hideWhenReady() {
    const current = run
    await nextTick()
    // les images différées (loading="lazy") ne se chargent qu'au défilement : on ne les attend pas
    await Promise.all(Array.from(document.images)
      .filter(img => !img.complete && img.loading !== 'lazy')
      .map(img => new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true })
        img.addEventListener('error', () => resolve(), { once: true })
      })))
    // une autre navigation a pu commencer entre-temps
    if (current !== run) return
    clearTimeout(timer)
    loading.value = false
  }

  nuxtApp.hook('page:start', show)
  nuxtApp.hook('page:finish', () => {
    hideWhenReady()
  })
  onMounted(() => {
    show()
    hideWhenReady()
  })

  return loading
}
