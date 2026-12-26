<script setup lang="ts">
import { DEPLOY_PLATFORMS, PROJECT_CATEGORIES } from '~/utils/adminTypes'
import type { Project } from '~/utils/adminTypes'

definePageMeta({ layout: 'admin' })
useSeoMeta({ title: 'Projets - Administration' })

const { state, saveProject, deleteProject } = useAdmin()
const toast = useToast()

const search = ref('')
const categoryFilter = ref('Toutes')

const categoryOptions = computed(() => ['Toutes', ...new Set([...PROJECT_CATEGORIES, ...state.value.projects.map(p => p.category)].filter(Boolean))])

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return [...state.value.projects]
    .filter(p => categoryFilter.value === 'Toutes' || p.category === categoryFilter.value)
    .filter(p => !q || [p.title, p.description, ...p.tags].some(v => v.toLowerCase().includes(q)))
    .sort((a, b) => b.start.localeCompare(a.start))
})

const empty = (): Omit<Project, 'id'> => ({
  title: '', description: '', image: '', category: PROJECT_CATEGORIES[0]!, tags: [], github: '', demo: '', platform: 'Vercel', start: '', end: ''
})

const open = ref(false)
const editingId = ref<string | null>(null)
const form = reactive(empty())

function openForm(project?: Project) {
  editingId.value = project?.id ?? null
  const { id: _id, ...rest } = project ?? { id: '', ...empty() }
  Object.assign(form, { ...rest, tags: [...rest.tags] })
  open.value = true
}

async function save() {
  const payload = { ...form, tags: [...form.tags], platform: form.demo ? form.platform : '' }
  if (payload.end && payload.end < payload.start) {
    toast.add({ title: 'Période invalide', description: 'La fin doit être postérieure au début.', color: 'error' })
    return
  }
  const id = editingId.value
  if (!await saveProject(id, payload)) return
  open.value = false
  toast.add({ title: id ? 'Projet modifié' : 'Projet créé', color: 'success', icon: 'i-lucide-check-circle' })
}

const confirmOpen = ref(false)
const pending = ref<Project | null>(null)

function askDelete(project: Project) {
  pending.value = project
  confirmOpen.value = true
}

async function doDelete() {
  if (!pending.value) return
  if (await deleteProject(pending.value.id)) {
    toast.add({ title: 'Projet supprimé', color: 'success', icon: 'i-lucide-check-circle' })
  }
}
</script>

<template>
  <div>
    <AdminPageHeader
      title="Mes projets"
      description="Les réalisations présentées sur l'accueil et la page Projets."
    >
      <UButton
        type="button"
        icon="i-lucide-plus"
        label="Nouveau projet"
        @click="openForm()"
      />
    </AdminPageHeader>

    <div class="flex flex-col sm:flex-row gap-3 mb-6">
      <UInput
        v-model="search"
        icon="i-lucide-search"
        placeholder="Rechercher un projet, une technologie…"
        class="flex-1"
      />
      <USelect
        v-model="categoryFilter"
        :items="categoryOptions"
        class="sm:w-52"
      />
    </div>

    <div
      v-if="!filtered.length"
      class="p-10 text-center text-sm text-muted rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700"
    >
      {{ state.projects.length ? 'Aucun projet ne correspond à votre recherche.' : 'Aucun projet. Créez-en un pour commencer.' }}
    </div>

    <div class="grid grid-cols-1 gap-5">
      <article
        v-for="project in filtered"
        :key="project.id"
        class="group flex flex-col md:flex-row gap-5 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50 transition-colors hover:border-primary-500/40"
      >
        <div class="w-full md:w-52 h-40 md:h-auto shrink-0 overflow-hidden rounded-xl bg-neutral-200 dark:bg-neutral-800 relative">
          <img
            v-if="project.image"
            :src="project.image"
            :alt="project.title"
            class="size-full object-cover"
          >
          <div
            v-else
            class="size-full flex items-center justify-center text-muted"
          >
            <UIcon
              name="i-lucide-image"
              class="size-6"
            />
          </div>
          <span
            v-if="project.start"
            class="absolute top-2 left-2 bg-black/70 text-white text-xs font-semibold px-2 py-0.5 rounded-md backdrop-blur-md"
          >
            {{ project.start.slice(0, 4) }}
          </span>
        </div>

        <div class="flex-1 min-w-0 flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <UBadge
                color="primary"
                variant="subtle"
                size="sm"
                class="rounded-md mb-1.5"
              >
                {{ project.category }}
              </UBadge>
              <h3 class="text-lg font-bold text-highlighted truncate">
                {{ project.title }}
              </h3>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <UButton
                type="button"
                color="neutral"
                variant="ghost"
                size="sm"
                icon="i-lucide-pencil"
                aria-label="Modifier"
                @click="openForm(project)"
              />
              <UButton
                type="button"
                color="error"
                variant="ghost"
                size="sm"
                icon="i-lucide-trash-2"
                aria-label="Supprimer"
                @click="askDelete(project)"
              />
            </div>
          </div>

          <p class="text-sm text-muted line-clamp-2">
            {{ project.description }}
          </p>

          <div class="flex flex-wrap gap-1.5">
            <UBadge
              v-for="tag in project.tags"
              :key="tag"
              color="neutral"
              variant="subtle"
              size="sm"
              class="rounded-lg"
            >
              {{ tag }}
            </UBadge>
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-3 mt-auto border-t border-neutral-200/60 dark:border-neutral-800/60">
            <UButton
              v-if="project.github"
              :to="project.github"
              target="_blank"
              size="xs"
              color="neutral"
              variant="outline"
              icon="i-simple-icons-github"
              label="GitHub"
            />
            <UButton
              v-if="project.demo"
              :to="project.demo"
              target="_blank"
              size="xs"
              icon="i-lucide-external-link"
              :label="project.platform || 'Démo'"
            />
          </div>
        </div>
      </article>
    </div>

    <UModal
      v-model:open="open"
      :title="editingId ? 'Modifier le projet' : 'Nouveau projet'"
      :ui="{ content: 'sm:max-w-2xl' }"
    >
      <template #body>
        <form
          id="project-form"
          class="space-y-4"
          @submit.prevent="save"
        >
          <UFormField
            label="Nom du projet"
            required
          >
            <UInput
              v-model="form.title"
              required
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Description"
            required
          >
            <UTextarea
              v-model="form.description"
              :rows="4"
              required
              class="w-full"
            />
          </UFormField>

          <AdminImageField
            v-model="form.image"
            label="Image du projet"
            shape="wide"
            hint="Format paysage recommandé, 2 Mo maximum."
          />

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UFormField label="Catégorie">
              <USelect
                v-model="form.category"
                :items="categoryOptions.filter(c => c !== 'Toutes')"
                class="w-full"
              />
            </UFormField>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UFormField
              label="Début"
              required
            >
              <UInput
                v-model="form.start"
                type="month"
                required
                class="w-full"
              />
            </UFormField>
            <UFormField
              label="Fin"
              help="Vide si le projet est en cours."
            >
              <UInput
                v-model="form.end"
                type="month"
                class="w-full"
              />
            </UFormField>
          </div>

          <UFormField
            label="Technologies utilisées"
            help="Tapez une technologie puis Entrée."
          >
            <UInputTags
              v-model="form.tags"
              placeholder="Ex: Nuxt.js"
              class="w-full"
            />
          </UFormField>

          <UFormField label="Lien GitHub">
            <UInput
              v-model="form.github"
              type="url"
              icon="i-simple-icons-github"
              placeholder="https://github.com/…"
              class="w-full"
            />
          </UFormField>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <UFormField label="Plateforme">
              <USelect
                v-model="form.platform"
                :items="DEPLOY_PLATFORMS"
                class="w-full"
              />
            </UFormField>
            <UFormField
              label="Lien de déploiement"
              class="sm:col-span-2"
            >
              <UInput
                v-model="form.demo"
                type="url"
                icon="i-lucide-external-link"
                placeholder="https://mon-projet.vercel.app"
                class="w-full"
              />
            </UFormField>
          </div>
          <p class="text-xs text-muted">
            Le bouton de démo du site public affiche aujourd'hui « Démo Vercel » quel que soit le choix de plateforme.
          </p>
        </form>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton
            color="neutral"
            variant="outline"
            label="Annuler"
            @click="open = false"
          />
          <UButton
            type="submit"
            form="project-form"
            icon="i-lucide-save"
            label="Enregistrer"
          />
        </div>
      </template>
    </UModal>

    <AdminConfirm
      v-model:open="confirmOpen"
      :title="`Supprimer « ${pending?.title} » ?`"
      description="Ce projet sera retiré de la liste."
      @confirm="doDelete"
    />
  </div>
</template>
