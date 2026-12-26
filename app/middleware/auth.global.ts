/** Protège les pages /admin (la vraie protection des données est faite par l'API). */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server || (to.path !== '/login' && !to.path.startsWith('/admin'))) return

  const { accessToken, refresh } = useAuth()
  const connected = Boolean(accessToken.value) || await refresh()

  if (to.path === '/login') {
    if (connected) return navigateTo('/admin')
  } else if (!connected) {
    return navigateTo('/login')
  }
})
