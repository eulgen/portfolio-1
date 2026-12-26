import type { AdminState } from './adminTypes'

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
