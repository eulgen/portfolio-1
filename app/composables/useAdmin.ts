import type { AdminProfile, AdminState, Experience, Project, Skill, SkillCategory } from '~/utils/adminTypes'

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

const emptyState = (): AdminState => ({
  profile: { fullName: '', role: '', photo: '', email: '', phone: '', location: '', description: '', cv: '', socials: [] },
  skillCategories: [],
  experiences: [],
  projects: []
})

/** Identifiant temporaire d'une ligne pas encore enregistrée. */
export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

/** État du back-office, lu et enregistré via l'API. */
export function useAdmin() {
  const state = useState<AdminState>('admin-state', emptyState)
  const hydrated = useState('admin-hydrated', () => false)
  const status = useState<SaveStatus>('admin-save-status', () => 'idle')
  const loadError = useState('admin-load-error', () => '')
  const { apiFetch } = useAuth()
  const toast = useToast()

  async function fetchState() {
    state.value = normalizePortfolio(await $fetch<AdminState>('/api/portfolio'))
  }

  async function load() {
    loadError.value = ''
    try {
      await fetchState()
      hydrated.value = true
    } catch (error) {
      loadError.value = apiErrorMessage(error)
    }
  }

  /** Envoie une modification puis relit les données. Renvoie false en cas d'échec. */
  async function mutate(request: () => Promise<unknown>) {
    status.value = 'saving'
    try {
      await request()
    } catch (error) {
      status.value = 'error'
      toast.add({ title: 'Échec de l\'enregistrement', description: apiErrorMessage(error), color: 'error', icon: 'i-lucide-triangle-alert' })
      return false
    }
    status.value = 'saved'
    // la modification est faite : un échec de relecture ne doit pas inciter à la refaire
    await fetchState().catch(error => toast.add({ title: 'Actualisation impossible', description: apiErrorMessage(error), color: 'warning' }))
    return true
  }

  /** Crée (POST) si l'identifiant est absent, sinon modifie (PUT). */
  function save(collection: string, id: string | null, body: object, createUrl = `/api/admin/${collection}`) {
    return mutate(() => apiFetch(id ? `/api/admin/${collection}/${id}` : createUrl, { method: id ? 'PUT' : 'POST', body }))
  }

  function remove(collection: string, id: string) {
    return mutate(() => apiFetch(`/api/admin/${collection}/${id}`, { method: 'DELETE' }))
  }

  return {
    state,
    hydrated,
    status,
    loadError,
    load,
    saveProfile: (profile: AdminProfile) => mutate(() => apiFetch('/api/admin/profile', { method: 'PUT', body: profile })),
    saveCategory: (id: string | null, body: Pick<SkillCategory, 'title' | 'description' | 'icon'>) => save('skill-categories', id, body),
    deleteCategory: (id: string) => remove('skill-categories', id),
    reorderCategories: (ids: string[]) => mutate(() => apiFetch('/api/admin/skill-categories/order', { method: 'PUT', body: { ids } })),
    saveSkill: (categoryId: string, id: string | null, body: Omit<Skill, 'id'>) =>
      save('skills', id, body, `/api/admin/skill-categories/${categoryId}/skills`),
    deleteSkill: (id: string) => remove('skills', id),
    saveExperience: (id: string | null, body: Omit<Experience, 'id'>) => save('experiences', id, body),
    deleteExperience: (id: string) => remove('experiences', id),
    saveProject: (id: string | null, body: Omit<Project, 'id'>) => save('projects', id, body),
    deleteProject: (id: string) => remove('projects', id)
  }
}

/** Envoie un fichier à l'API et renvoie son adresse. */
export function useUpload() {
  const { apiFetch } = useAuth()
  return async (file: File) => {
    const body = new FormData()
    body.append('file', file)
    const res = await apiFetch<{ url: string }>('/api/admin/files', { method: 'POST', body })
    return res.url
  }
}
