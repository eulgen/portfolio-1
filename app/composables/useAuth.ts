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

  const { $api, $notify } = useNuxtApp()

  async function login(email: string, password: string) {
    const res = await $api<{ accessToken: string }>('/api/auth/login', { method: 'POST', body: { email, password }, successKey: 'LOGIN' })
    accessToken.value = res.accessToken
  }

  async function requestToken() {
    try {
      const res = await $api<{ accessToken: string }>('/api/auth/refresh', { method: 'POST', silentStatus: [401], successKey: 'NONE' })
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
      await $api('/api/auth/logout', { method: 'POST', successKey: 'LOGOUT' })
    } finally {
      accessToken.value = null
      clearNuxtState(['admin-state', 'admin-hydrated', 'admin-save-status', 'admin-load-error'])
      await navigateTo('/login')
    }
  }

  /** $fetch authentifié : renouvelle le jeton et réessaie une fois après un 401. */
  async function apiFetch<T>(url: string, options: Options = {}): Promise<T> {
    const call = (silentStatus?: number[]) => $api(url, {
      ...options,
      silentStatus,
      headers: { ...options.headers as Record<string, string>, Authorization: `Bearer ${accessToken.value}` }
    }) as Promise<T>

    try {
      // un premier 401 est normal : le jeton est renouvelé puis l'appel rejoué
      return await call([401])
    } catch (error) {
      if ((error as { status?: number }).status !== 401) throw error
      if (await refresh()) return await call()
      $notify(sessionExpiredMessage(), 'error')
      await navigateTo('/login')
      throw error
    }
  }

  return { accessToken, login, logout, refresh, apiFetch }
}
