import type { NitroFetchOptions } from 'nitropack'

type Options = NitroFetchOptions<string>

// Un seul renouvellement à la fois : un refresh token ne sert qu'une fois
let refreshing: Promise<boolean> | null = null

/**
 * Connexion à l'API. L'access token reste en mémoire ; le refresh token est un
 * cookie HttpOnly que le JavaScript ne peut pas lire. À utiliser côté client.
 */
export function useAuth() {
  const accessToken = useState<string | null>('access-token', () => null)

  async function login(email: string, password: string) {
    const res = await $fetch<{ accessToken: string }>('/api/auth/login', { method: 'POST', body: { email, password } })
    accessToken.value = res.accessToken
  }

  async function requestToken() {
    try {
      const res = await $fetch<{ accessToken: string }>('/api/auth/refresh', { method: 'POST' })
      accessToken.value = res.accessToken
      return true
    } catch {
      accessToken.value = null
      return false
    }
  }

  function refresh(): Promise<boolean> {
    refreshing ??= (async () => {
      // le verrou évite que deux onglets utilisent le même cookie en même temps
      return navigator.locks ? await navigator.locks.request('auth-refresh', requestToken) : await requestToken()
    })().finally(() => {
      refreshing = null
    })
    return refreshing
  }

  async function logout() {
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
    } finally {
      accessToken.value = null
      clearNuxtState(['admin-state', 'admin-hydrated', 'admin-save-status', 'admin-load-error'])
      await navigateTo('/admin/login')
    }
  }

  /** $fetch authentifié : renouvelle le jeton et réessaie une fois après un 401. */
  async function apiFetch<T>(url: string, options: Options = {}): Promise<T> {
    const call = () => $fetch(url, {
      ...options,
      headers: { ...options.headers as Record<string, string>, Authorization: `Bearer ${accessToken.value}` }
    }) as Promise<T>

    try {
      return await call()
    } catch (error) {
      if ((error as { status?: number }).status !== 401) throw error
      if (await refresh()) return await call()
      await navigateTo('/admin/login')
      throw error
    }
  }

  return { accessToken, login, logout, refresh, apiFetch }
}
