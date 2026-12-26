import type { AdminState } from '~/utils/adminTypes'

/**
 * Contenu du portfolio (profil, stack, expériences, projets) lu par le site public.
 * Si l'API est injoignable, "portfolio-unavailable" passe à true et la mise en page
 * affiche un message à la place du contenu : aucune donnée de remplacement.
 */
export async function usePortfolio() {
  // côté serveur, Nuxt appelle le backend directement ; le navigateur passe par le relais /api
  const url = import.meta.server ? `${useRuntimeConfig().apiUrl}/api/portfolio` : '/api/portfolio'
  const unavailable = useState('portfolio-unavailable', () => false)
  const { data } = await useAsyncData('portfolio', async () => {
    try {
      const portfolio = normalizePortfolio(await $fetch<AdminState>(url, { timeout: 5000 }))
      unavailable.value = false
      return portfolio
    } catch {
      unavailable.value = true
      return emptyPortfolio()
    }
  })
  return computed(() => data.value ?? emptyPortfolio())
}
