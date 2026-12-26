import type { AdminState } from '~/utils/adminTypes'

/**
 * Contenu du portfolio (profil, stack, expériences, projets) lu par le site public.
 * Si l'API est injoignable, les données initiales (adminSeed.ts) sont affichées.
 */
export async function usePortfolio() {
  // côté serveur, Nuxt appelle le backend directement ; le navigateur passe par le relais /api
  const url = import.meta.server ? `${useRuntimeConfig().apiUrl}/api/portfolio` : '/api/portfolio'
  const { data } = await useAsyncData('portfolio', async () => {
    try {
      return normalizePortfolio(await $fetch<AdminState>(url, { timeout: 5000 }))
    } catch {
      return createAdminSeed()
    }
  })
  return computed(() => data.value ?? createAdminSeed())
}
