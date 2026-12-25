import type { AdminState } from '~/utils/adminTypes'

/**
 * Contenu du portfolio (profil, stack, expériences, projets) lu par le site public.
 * Point d'entrée unique : pour le brancher à une API, il suffit de modifier ce fichier.
 * Pour l'instant, il renvoie les données initiales (adminSeed.ts).
 */
export async function usePortfolio() {
  const data = useState<AdminState>('portfolio', () => createAdminSeed())
  return computed(() => data.value)
}
