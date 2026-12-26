// https://nuxt.com/docs/api/configuration/nuxt-config
const apiUrl = process.env.API_URL || 'http://localhost:8080'

export default defineNuxtConfig({
  // loader des pages rendues dans le navigateur (app/spa-loading-template.html)

  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'motion-v/nuxt'
  ],

  devtools: {
    enabled: false
  },

  css: ['~/assets/css/main.css'],
  spaLoadingTemplate: true,

  runtimeConfig: {
    // adresse du backend pour le rendu serveur, surchargée par NUXT_API_URL
    apiUrl
  },

  // Relais vers Spring Boot, préfixe par préfixe : Nuxt utilise aussi /api/_…
  routeRules: {
    '/api/auth/**': { proxy: `${apiUrl}/api/auth/**` },
    '/api/admin/**': { proxy: `${apiUrl}/api/admin/**` },
    '/api/files/**': { proxy: `${apiUrl}/api/files/**` },
    '/api/portfolio': { proxy: `${apiUrl}/api/portfolio` },
    '/admin/**': { ssr: false },
    '/login': { ssr: false }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    preset: 'node-server'
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  ogImage: {
    zeroRuntime: true
  }
})
