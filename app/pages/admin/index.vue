<script setup lang="ts">
definePageMeta({ layout: 'admin' })
useSeoMeta({ title: 'Administration' })

const { state, reset } = useAdmin()
const toast = useToast()
const confirmReset = ref(false)

const totalSkills = computed(() => state.value.skillCategories.reduce((n, c) => n + c.skills.length, 0))

const cards = computed(() => [
  { label: 'Profil', value: state.value.profile.fullName, hint: state.value.profile.role, icon: 'i-lucide-user', to: '/admin/profile' },
  { label: 'Technologies', value: String(totalSkills.value), hint: `${state.value.skillCategories.length} catégories`, icon: 'i-lucide-layers', to: '/admin/skills' },
  { label: 'Expériences', value: String(state.value.experiences.length), hint: 'postes occupés', icon: 'i-lucide-briefcase', to: '/admin/experience' },
  { label: 'Projets', value: String(state.value.projects.length), hint: 'réalisations publiées', icon: 'i-lucide-folder-git-2', to: '/admin/projects' }
])

function doReset() {
  reset()
  toast.add({ title: 'Données réinitialisées', description: 'Les valeurs du site actuel ont été restaurées.', color: 'success', icon: 'i-lucide-check-circle' })
}
</script>

<template>
  <div>
    <AdminPageHeader
      title="Vue d'ensemble"
      description="Gérez le contenu affiché sur votre portfolio : profil, technologies, expériences et projets."
    />

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <NuxtLink
        v-for="card in cards"
        :key="card.to"
        :to="card.to"
        class="group flex items-center gap-4 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50 transition-colors hover:border-primary-500/40 hover:bg-neutral-100 dark:hover:bg-neutral-900"
      >
        <div class="p-3 rounded-xl bg-primary/10 text-primary">
          <UIcon
            :name="card.icon"
            class="size-5"
          />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-xs text-muted">
            {{ card.label }}
          </p>
          <p class="text-lg font-bold text-highlighted truncate">
            {{ card.value }}
          </p>
          <p class="text-xs text-muted truncate">
            {{ card.hint }}
          </p>
        </div>
        <UIcon
          name="i-lucide-arrow-right"
          class="size-4 text-muted transition-transform group-hover:translate-x-1"
        />
      </NuxtLink>
    </div>

    <AdminCard
      class="mt-6"
      title="Données"
      description="Les modifications sont enregistrées dans ce navigateur. Elles ne sont pas encore envoyées au site public."
      icon="i-lucide-database"
    >
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        icon="i-lucide-rotate-ccw"
        label="Restaurer les données du site"
        @click="confirmReset = true"
      />
    </AdminCard>

    <AdminConfirm
      v-model:open="confirmReset"
      title="Restaurer les données ?"
      description="Toutes vos modifications locales seront remplacées par les données actuellement affichées sur le site."
      confirm-label="Restaurer"
      @confirm="doReset"
    />
  </div>
</template>
