declare module 'ofetch' {
  interface FetchOptions {
    /** Statuts pour lesquels aucun toast n'est affiché (cas traités par l'appelant). */
    silentStatus?: number[]
    /** Clé de messages.json > success, à la place du message lié au statut. */
    successKey?: string
  }
}

/**
 * Intercepteur de l'API : tout appel passant par $api affiche ses erreurs,
 * et ses succès pour les modifications, dans un toast.
 */
export default defineNuxtPlugin((nuxtApp) => {
  function notify(title: string, type: 'error' | 'success') {
    if (import.meta.server) return
    nuxtApp.runWithContext(() => useToast().add({
      // même message, même toast : pas d'empilement
      id: title,
      title,
      color: type,
      icon: type === 'error' ? 'i-lucide-triangle-alert' : 'i-lucide-check-circle'
    }))
  }

  const api = $fetch.create({
    // sans cela, un nouvel essai automatique afficherait l'erreur deux fois
    retry: 0,
    onRequestError({ error }) {
      notify(error.name === 'TimeoutError' ? timeoutMessage() : errorMessage(), 'error')
    },
    onResponseError({ response, options }) {
      if (options.silentStatus?.includes(response.status)) return
      notify(errorMessage(response.status, response._data), 'error')
    },
    onResponse({ response, options }) {
      const method = (options.method ?? 'GET').toUpperCase()
      if (!response.ok || method === 'GET' || options.successKey === 'NONE') return
      notify(successMessage(response.status, method, options.successKey), 'success')
    }
  })

  return { provide: { api, notify } }
})
