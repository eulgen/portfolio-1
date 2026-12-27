import messages from './messages.json'

const errors: Record<string, string> = messages.errors
const success: Record<string, string> = messages.success
const fields: Record<string, string> = messages.fields

interface Problem {
  detail?: string
  errors?: { field: string, message: string }[]
}

/** « socials[0].url » devient « Lien ». */
function fieldLabel(path: string) {
  const name = path.split('.').pop()!.replace(/\[\d+\]$/, '')
  return fields[name] ?? name
}

/** Message affiché à l'utilisateur, sans code d'erreur. */
export function errorMessage(status?: number, problem?: Problem): string {
  if (!status) return errors.NETWORK!
  // erreurs serveur : jamais de détail technique
  if (status < 500) {
    if (problem?.errors?.length) return problem.errors.map(e => `${fieldLabel(e.field)} : ${e.message}`).join(' · ')
    if (problem?.detail) return problem.detail
  }
  return errors[status] ?? errors.DEFAULT!
}

export function sessionExpiredMessage() {
  return errors.SESSION_EXPIRED!
}

export function timeoutMessage() {
  return errors.TIMEOUT!
}

/** Message de succès, choisi par une clé explicite ou d'après le statut HTTP. */
export function successMessage(status: number, method: string, key?: string): string {
  // un 204 hors suppression est une modification
  const code = status === 204 && method !== 'DELETE' ? 200 : status
  return success[key ?? code] ?? success.DEFAULT!
}
