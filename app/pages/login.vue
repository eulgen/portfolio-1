<script setup lang="ts">
definePageMeta({ layout: false })
useSeoMeta({ title: 'Connexion - Administration', robots: 'noindex, nofollow' })

const { login } = useAuth()
const form = reactive({ email: '', password: '' })
const showPassword = ref(false)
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
  <div class="min-h-screen flex flex-col items-center justify-center gap-5 p-4 bg-default bg-[url('/login-bg.svg')] dark:bg-[url('/login-bg-dark.svg')] bg-cover bg-center">
    <div class="w-full max-w-md p-7 sm:p-10 rounded-3xl border border-default bg-default shadow-xl shadow-neutral-950/5">
      <div class="flex flex-col items-center text-center mb-8">
        <img
          src="/favicon.svg"
          alt=""
          class="size-16 mb-4 rounded-2xl"
        >
        <h1 class="text-2xl sm:text-3xl font-bold text-highlighted">
          Administration
        </h1>
        <p class="mt-2 text-base text-muted">
          Connectez-vous pour gérer le portfolio
        </p>
      </div>

      <form
        class="space-y-6"
        @submit.prevent="submit"
      >
        <UAlert
          v-if="error"
          color="error"
          variant="subtle"
          icon="i-lucide-triangle-alert"
          :title="error"
        />

        <UFormField
          label="Email"
          size="xl"
        >
          <UInput
            v-model="form.email"
            type="email"
            autocomplete="username"
            icon="i-lucide-mail"
            placeholder="vous@exemple.com"
            size="xl"
            required
            autofocus
            class="w-full"
            :ui="{ base: 'h-12' }"
          />
        </UFormField>

        <UFormField
          label="Mot de passe"
          size="xl"
        >
          <UInput
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            icon="i-lucide-lock"
            placeholder="Votre mot de passe"
            size="xl"
            required
            class="w-full"
            :ui="{ base: 'h-12', trailing: 'pe-1.5' }"
          >
            <template #trailing>
              <UButton
                color="neutral"
                variant="link"
                size="lg"
                class="cursor-pointer"
                :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
                :aria-pressed="showPassword"
                @click="showPassword = !showPassword"
              />
            </template>
          </UInput>
        </UFormField>

        <UButton
          type="submit"
          label="Se connecter"
          icon="i-lucide-log-in"
          size="xl"
          class="cursor-pointer h-12 mt-2 font-semibold"
          :loading="loading"
          block
        />
      </form>
    </div>

    <NuxtLink
      to="/"
      class="inline-flex items-center gap-2 text-sm text-muted hover:text-highlighted transition-colors"
    >
      <UIcon
        name="i-lucide-arrow-left"
        class="size-4"
      />
      Retour au site
    </NuxtLink>
  </div>
</template>
