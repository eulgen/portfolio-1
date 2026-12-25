<script setup lang="ts">
import type { Experience } from '~/utils/adminTypes'

definePageMeta({ layout: 'admin' })
useSeoMeta({ title: 'Expérience - Administration' })

const { state } = useAdmin()
const toast = useToast()

const sorted = computed(() => [...state.value.experiences].sort((a, b) => b.start.localeCompare(a.start)))

function formatMonth(value: string) {
  if (!value) return ''
  const d = new Date(`${value}-01`)
  if (isNaN(d.getTime())) return value
  return new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }).format(d)
}

function isImage(logo: string) {
  return logo.includes('/') || logo.includes('.')
}

const empty = (): Omit<Experience, 'id'> => ({
  position: '', company: '', url: '', logo: '', color: '#6366F1', start: '', end: '', current: false
})

const open = ref(false)
const editingId = ref<string | null>(null)
const form = reactive(empty())

function openForm(experience?: Experience) {
  editingId.value = experience?.id ?? null
  const { id: _id, ...rest } = experience ?? { id: '', ...empty() }
  Object.assign(form, rest)
  open.value = true
}

function save() {
  const payload = { ...form, end: form.current ? '' : form.end }
  if (payload.end && payload.end < payload.start) {
    toast.add({ title: 'Période invalide', description: 'La fin doit être postérieure au début.', color: 'error' })
    return
  }
  if (editingId.value) {
    const target = state.value.experiences.find(e => e.id === editingId.value)
    if (target) Object.assign(target, payload)
  } else {
    state.value.experiences.push({ id: uid('e'), ...payload })
  }
  open.value = false
  toast.add({ title: editingId.value ? 'Expérience modifiée' : 'Expérience ajoutée', color: 'success', icon: 'i-lucide-check-circle' })
}

const confirmOpen = ref(false)
const pending = ref<Experience | null>(null)

function askDelete(experience: Experience) {
  pending.value = experience
  confirmOpen.value = true
}

function doDelete() {
  if (!pending.value) return
  state.value.experiences = state.value.experiences.filter(e => e.id !== pending.value!.id)
  toast.add({ title: 'Expérience supprimée', color: 'success', icon: 'i-lucide-check-circle' })
}
</script>

<template>
  <div>
    <AdminPageHeader
      title="Expérience professionnelle"
      description="Vos postes, du plus récent au plus ancien, présentés comme la frise chronologique de l'accueil."
    >
      <UButton
        type="button"
        icon="i-lucide-plus"
        label="Ajouter un poste"
        @click="openForm()"
      />
    </AdminPageHeader>

    <div
      v-if="!sorted.length"
      class="p-10 text-center text-sm text-muted rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700"
    >
      Aucune expérience renseignée.
    </div>

    <!-- Frise identique à l'accueil -->
    <div class="relative border-l border-neutral-200 dark:border-neutral-800 ml-3 flex flex-col gap-5">
      <div
        v-for="experience in sorted"
        :key="experience.id"
        class="relative pl-6"
      >
        <span
          class="absolute -left-[7px] top-6 size-3 rounded-full border-2 border-white dark:border-neutral-900"
          :style="{ backgroundColor: experience.color }"
        />

        <div class="flex items-start justify-between gap-4 p-5 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50">
          <div class="min-w-0 space-y-1.5">
            <div class="flex items-center flex-wrap gap-2 text-xs text-muted">
              <span class="font-medium text-neutral-600 dark:text-neutral-400 capitalize">
                {{ formatMonth(experience.start) }}<template v-if="experience.current || experience.end"> – {{ experience.current ? 'Aujourd\'hui' : formatMonth(experience.end) }}</template>
              </span>
              <span>•</span>
              <span
                class="inline-flex items-center gap-1.5 font-semibold"
                :style="{ color: experience.color }"
              >
                <img
                  v-if="experience.logo && isImage(experience.logo)"
                  :src="experience.logo"
                  :alt="experience.company"
                  class="size-5 rounded object-cover shadow-sm"
                >
                <UIcon
                  v-else-if="experience.logo"
                  :name="experience.logo"
                  class="size-4"
                />
                {{ experience.company }}
              </span>
            </div>
            <h3 class="text-base font-medium text-highlighted">
              {{ experience.position }}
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
              @click="openForm(experience)"
            />
            <UButton
              type="button"
              color="error"
              variant="ghost"
              size="sm"
              icon="i-lucide-trash-2"
              aria-label="Supprimer"
              @click="askDelete(experience)"
            />
          </div>
        </div>
      </div>
    </div>

    <UModal
      v-model:open="open"
      :title="editingId ? 'Modifier l\'expérience' : 'Nouvelle expérience'"
      :ui="{ content: 'sm:max-w-xl' }"
    >
      <template #body>
        <form
          id="experience-form"
          class="space-y-4"
          @submit.prevent="save"
        >
          <UFormField
            label="Poste"
            required
          >
            <UInput
              v-model="form.position"
              placeholder="Ex: Développeur Web Fullstack"
              required
              class="w-full"
            />
          </UFormField>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UFormField
              label="Entreprise"
              required
            >
              <UInput
                v-model="form.company"
                required
                class="w-full"
              />
            </UFormField>
            <UFormField
              label="Site de l'entreprise"
              help="Laissez vide ou « # » s'il n'y en a pas."
            >
              <UInput
                v-model="form.url"
                placeholder="https://…"
                class="w-full"
              />
            </UFormField>
          </div>

          <AdminImageField
            v-model="form.logo"
            label="Logo de l'entreprise"
            hint="Image importée, URL, ou nom d'icône Iconify."
          />

          <UFormField
            label="Couleur"
            help="Couleur du point de la frise et du nom de l'entreprise."
          >
            <div class="flex items-center gap-2">
              <input
                v-model="form.color"
                type="color"
                class="size-9 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-transparent p-0.5 cursor-pointer"
              >
              <UInput
                v-model="form.color"
                class="w-32"
              />
            </div>
          </UFormField>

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
            <UFormField label="Fin">
              <UInput
                v-model="form.end"
                type="month"
                :disabled="form.current"
                class="w-full"
              />
            </UFormField>
          </div>
          <USwitch
            v-model="form.current"
            label="Poste actuel"
          />
          <p class="text-xs text-muted">
            Le site public n'affiche aujourd'hui que la date de début.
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
            form="experience-form"
            icon="i-lucide-save"
            label="Enregistrer"
          />
        </div>
      </template>
    </UModal>

    <AdminConfirm
      v-model:open="confirmOpen"
      :title="`Supprimer « ${pending?.position} » ?`"
      description="Cette expérience sera retirée de la liste."
      @confirm="doDelete"
    />
  </div>
</template>
