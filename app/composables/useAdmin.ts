import type { AdminState } from '~/utils/adminTypes'

const STORAGE_KEY = 'portfolio-admin-v1'

export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

/**
 * État du back-office, enregistré dans le navigateur (localStorage).
 * Il n'est relié à aucune API : le site public n'est pas modifié.
 */
export function useAdmin() {
  const state = useState<AdminState>('admin-state', () => createAdminSeed())
  const hydrated = useState('admin-hydrated', () => false)
  const status = useState<SaveStatus>('admin-save-status', () => 'idle')

  let watching = false

  async function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) state.value = { ...createAdminSeed(), ...JSON.parse(raw) }
    } catch {
      // données illisibles : on garde les valeurs initiales
    }
    hydrated.value = true
    if (!watching) {
      watching = true
      watch(state, (value) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
          status.value = 'saved'
        } catch {
          status.value = 'error'
        }
      }, { deep: true })
    }
  }

  function reset() {
    state.value = createAdminSeed()
  }

  return { state, hydrated, status, load, reset }
}

/** Lit un fichier et le renvoie en data URL (stocké dans le navigateur). */
export function uploadFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
