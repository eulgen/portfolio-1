import { SOCIAL_ICONS } from './adminTypes'
import type { AdminState, SocialLink } from './adminTypes'

export function emptyPortfolio(): AdminState {
  return {
    profile: { fullName: '', role: '', photo: '', email: '', phone: '', location: '', description: '', cv: '', socials: [] },
    skillCategories: [],
    experiences: [],
    projects: []
  }
}

/** L'API renvoie null pour une date absente ; les formulaires attendent une chaîne vide. */
export function normalizePortfolio(data: AdminState): AdminState {
  return {
    ...data,
    experiences: data.experiences.map(e => ({ ...e, end: e.end ?? '' })),
    projects: data.projects.map(p => ({ ...p, end: p.end ?? '' }))
  }
}

/** Message lisible à partir d'une erreur de l'API (ProblemDetail). */
export function apiErrorMessage(error: unknown): string {
  const problem = (error as { data?: { detail?: string, errors?: { field: string, message: string }[] } })?.data
  if (problem?.errors?.length) return problem.errors.map(e => `${e.field} : ${e.message}`).join(' · ')
  return problem?.detail || 'Le serveur est injoignable. Réessayez dans un instant.'
}

/** Boutons des réseaux sociaux enregistrés dans le profil. */
export function socialButtons(socials: SocialLink[]) {
  return socials
    .filter(s => s.url)
    .map(s => ({
      'icon': SOCIAL_ICONS[s.network] || 'i-lucide-link',
      'to': s.url,
      'target': '_blank',
      'aria-label': s.network
    }))
}
