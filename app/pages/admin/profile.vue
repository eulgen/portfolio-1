<script setup lang="ts">
import { SOCIAL_NETWORKS, SOCIAL_ICONS } from '~/utils/adminTypes'
import type { AdminProfile } from '~/utils/adminTypes'

definePageMeta({ layout: 'admin' })
useSeoMeta({ title: 'Profil - Administration' })

const { state, status, saveProfile } = useAdmin()
const hydrated = useState<boolean>('admin-hydrated')
const toast = useToast()

const clone = (p: AdminProfile): AdminProfile => JSON.parse(JSON.stringify(p))
const draft = ref<AdminProfile>(clone(state.value.profile))
watch(hydrated, () => {
  draft.value = clone(state.value.profile)
})

const dirty = computed(() => JSON.stringify(draft.value) !== JSON.stringify(state.value.profile))

function addSocial() {
  draft.value.socials.push({ id: uid('s'), network: 'GitLab', url: '' })
}

function removeSocial(id: string) {
  draft.value.socials = draft.value.socials.filter(s => s.id !== id)
}

async function save() {
  if (!await saveProfile(draft.value)) return
  draft.value = clone(state.value.profile)
  toast.add({ title: 'Profil enregistré', color: 'success', icon: 'i-lucide-check-circle' })
}

function cancel() {
  draft.value = clone(state.value.profile)
}
</script>

<template>
  <form
    class="space-y-6"
    @submit.prevent="save"
  >
    <AdminPageHeader
      title="Profil"
      description="Vos informations personnelles, affichées sur l'accueil, la page À propos et la page Contact."
    >
      <UButton
        type="button"
        color="neutral"
        variant="ghost"
        label="Annuler"
        :disabled="!dirty"
        @click="cancel"
      />
      <UButton
        type="submit"
        icon="i-lucide-save"
        label="Enregistrer"
        :disabled="!dirty"
        :loading="status === 'saving'"
      />
    </AdminPageHeader>

    <AdminCard
      title="Identité"
      description="Photo, nom et présentation."
      icon="i-lucide-user"
    >
      <div class="space-y-5">
        <AdminImageField
          v-model="draft.photo"
          label="Photo de profil"
          hint="Carré recommandé, 2 Mo maximum."
        />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <UFormField
            label="Nom complet"
            required
          >
            <UInput
              v-model="draft.fullName"
              required
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Poste"
            required
          >
            <UInput
              v-model="draft.role"
              placeholder="Ex: Ingénieur Logiciel Full-Stack"
              required
              class="w-full"
            />
          </UFormField>
        </div>
        <UFormField
          label="Description"
          help="Texte d'introduction affiché sous votre nom."
        >
          <UTextarea
            v-model="draft.description"
            :rows="4"
            class="w-full"
          />
        </UFormField>
      </div>
    </AdminCard>

    <AdminCard
      title="Coordonnées"
      description="Utilisées sur la page Contact."
      icon="i-lucide-contact"
    >
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <UFormField
          label="Email"
          required
        >
          <UInput
            v-model="draft.email"
            type="email"
            icon="i-lucide-mail"
            required
            class="w-full"
          />
        </UFormField>
        <UFormField label="Téléphone">
          <UInput
            v-model="draft.phone"
            type="tel"
            icon="i-lucide-phone"
            class="w-full"
          />
        </UFormField>
        <UFormField
          label="Localisation"
          class="sm:col-span-2"
        >
          <UInput
            v-model="draft.location"
            icon="i-lucide-map-pin"
            class="w-full"
          />
        </UFormField>
      </div>
    </AdminCard>

    <AdminCard
      title="CV"
      description="Fichier proposé au téléchargement depuis l'accueil."
      icon="i-lucide-file-text"
    >
      <AdminImageField
        v-model="draft.cv"
        accept="application/pdf"
        hint="PDF, 2 Mo maximum. Saisissez une URL ou importez un fichier."
      />
    </AdminCard>

    <AdminCard
      title="Réseaux sociaux"
      description="GitHub, LinkedIn, GitLab… affichés dans le pied de page et la page Contact."
      icon="i-lucide-share-2"
    >
      <template #actions>
        <UButton
          type="button"
          size="sm"
          color="neutral"
          variant="outline"
          icon="i-lucide-plus"
          label="Ajouter"
          @click="addSocial"
        />
      </template>

      <p
        v-if="!draft.socials.length"
        class="text-sm text-muted"
      >
        Aucun réseau renseigné.
      </p>

      <div class="space-y-3">
        <div
          v-for="social in draft.socials"
          :key="social.id"
          class="flex flex-col sm:flex-row sm:items-center gap-2"
        >
          <USelect
            v-model="social.network"
            :items="SOCIAL_NETWORKS"
            :icon="SOCIAL_ICONS[social.network]"
            class="sm:w-48"
          />
          <UInput
            v-model="social.url"
            type="url"
            placeholder="https://…"
            required
            class="flex-1"
          />
          <UButton
            type="button"
            color="error"
            variant="ghost"
            icon="i-lucide-trash-2"
            aria-label="Supprimer"
            @click="removeSocial(social.id)"
          />
        </div>
      </div>
    </AdminCard>
  </form>
</template>
