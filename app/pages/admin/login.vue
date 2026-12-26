<script setup lang="ts">
definePageMeta({ layout: false })
useSeoMeta({ title: 'Connexion - Administration', robots: 'noindex, nofollow' })

const { login } = useAuth()
const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref('')

async function submit() {
  loading.value = true
  error.value = ''
  try {
    await login(form.email, form.password)
    await navigateTo('/admin')
  } catch (e) {
    error.value = apiErrorMessage(e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-default">
    <form
      class="w-full max-w-sm space-y-4 p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80"
      @submit.prevent="submit"
    >
      <h1 class="text-xl font-bold text-highlighted">
        Administration
      </h1>

      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        :title="error"
      />

      <UFormField
        label="Email"
        required
      >
        <UInput
          v-model="form.email"
          type="email"
          autocomplete="username"
          required
          class="w-full"
        />
      </UFormField>

      <UFormField
        label="Mot de passe"
        required
      >
        <UInput
          v-model="form.password"
          type="password"
          autocomplete="current-password"
          required
          class="w-full"
        />
      </UFormField>

      <UButton
        type="submit"
        label="Se connecter"
        icon="i-lucide-log-in"
        :loading="loading"
        block
      />
    </form>
  </div>
</template>
