<script setup lang="ts">
const route = useRoute()
const { load, status, hydrated, loadError } = useAdmin()
const { logout } = useAuth()

onMounted(load)

const statusLabel = computed(() => ({
  idle: 'Connecté à l\'API',
  saving: 'Enregistrement…',
  saved: 'Enregistré',
  error: 'Échec de l\'enregistrement'
})[status.value])

useSeoMeta({ robots: 'noindex, nofollow' })

// classe sur <body> : couvre aussi les modales et toasts, rendus hors de la page
useHead({ bodyAttrs: { class: 'admin-root' } })

const items = [
  { label: 'Vue d\'ensemble', icon: 'i-lucide-layout-dashboard', to: '/admin' },
  { label: 'Profil', icon: 'i-lucide-user', to: '/admin/profile' },
  { label: 'Langages & Frameworks', icon: 'i-lucide-layers', to: '/admin/skills' },
  { label: 'Expérience', icon: 'i-lucide-briefcase', to: '/admin/experience' },
  { label: 'Projets', icon: 'i-lucide-folder-git-2', to: '/admin/projects' }
]

const mobileOpen = ref(false)
watch(() => route.fullPath, () => {
  mobileOpen.value = false
})

function isActive(to: string) {
  return to === '/admin' ? route.path === '/admin' : route.path.startsWith(to)
}
</script>

<template>
  <div class="min-h-screen bg-default">
    <!-- Barre mobile -->
    <div class="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-default/90 backdrop-blur">
      <span class="font-bold text-highlighted">Administration</span>
      <div class="flex items-center gap-1">
        <ColorModeButton />
        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          aria-label="Menu"
          @click="mobileOpen = !mobileOpen"
        />
      </div>
    </div>

    <div class="mx-auto flex max-w-7xl">
      <!-- Sidebar -->
      <aside
        class="fixed lg:sticky top-14 lg:top-0 z-20 h-[calc(100vh-3.5rem)] lg:h-screen w-64 shrink-0 flex-col gap-6 p-4 border-r border-neutral-200/80 dark:border-neutral-800/80 bg-default"
        :class="mobileOpen ? 'flex' : 'hidden lg:flex'"
      >
        <div class="hidden lg:flex items-center justify-between px-2 pt-2">
          <div>
            <p class="text-lg font-bold text-highlighted">
              Administration
            </p>
            <p class="text-xs text-muted">
              Contenu du portfolio
            </p>
          </div>
          <ColorModeButton />
        </div>

        <nav class="flex flex-col gap-1">
          <NuxtLink
            v-for="item in items"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
            :class="isActive(item.to)
              ? 'bg-primary/10 text-primary'
              : 'text-muted hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-highlighted'"
          >
            <UIcon
              :name="item.icon"
              class="size-4"
            />
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="mt-auto space-y-3">
          <p
            class="flex items-center gap-2 px-2 text-xs"
            :class="status === 'error' ? 'text-error' : 'text-muted'"
          >
            <UIcon
              :name="status === 'saving' ? 'i-lucide-loader-circle' : status === 'error' ? 'i-lucide-triangle-alert' : 'i-lucide-cloud-check'"
              class="size-4"
              :class="{ 'animate-spin': status === 'saving' }"
            />
            {{ statusLabel }}
          </p>
          <UButton
            to="/"
            label="Voir le site"
            icon="i-lucide-external-link"
            color="neutral"
            variant="outline"
            size="sm"
            block
            target="_blank"
          />
          <UButton
            label="Se déconnecter"
            icon="i-lucide-log-out"
            color="neutral"
            variant="ghost"
            size="sm"
            block
            @click="logout"
          />
        </div>
      </aside>

      <main class="flex-1 min-w-0 p-4 sm:p-8">
        <div
          v-if="!hydrated && loadError"
          class="space-y-3"
        >
          <UAlert
            color="error"
            variant="subtle"
            :title="loadError"
          />
          <UButton
            label="Réessayer"
            icon="i-lucide-rotate-ccw"
            @click="load"
          />
        </div>
        <div
          v-else-if="!hydrated"
          class="flex items-center gap-2 text-sm text-muted"
        >
          <UIcon
            name="i-lucide-loader-circle"
            class="size-4 animate-spin"
          />
          Chargement…
        </div>
        <slot v-else />
      </main>
    </div>
  </div>
</template>
