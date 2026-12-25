<script setup lang="ts">
import type { Skill, SkillCategory } from '~/utils/adminTypes'

definePageMeta({ layout: 'admin' })
useSeoMeta({ title: 'Langages & Frameworks - Administration' })

const { state } = useAdmin()
const toast = useToast()
const categories = computed(() => state.value.skillCategories)

// --- Catégories ---------------------------------------------------------
const catOpen = ref(false)
const catEditingId = ref<string | null>(null)
const catForm = reactive({ title: '', description: '', icon: 'i-lucide-layers' })

function openCategory(category?: SkillCategory) {
  catEditingId.value = category?.id ?? null
  Object.assign(catForm, category
    ? { title: category.title, description: category.description, icon: category.icon }
    : { title: '', description: '', icon: 'i-lucide-layers' })
  catOpen.value = true
}

function saveCategory() {
  if (catEditingId.value) {
    const target = categories.value.find(c => c.id === catEditingId.value)
    if (target) Object.assign(target, { ...catForm })
  } else {
    categories.value.push({ id: uid('c'), ...catForm, skills: [] })
  }
  catOpen.value = false
  toast.add({ title: catEditingId.value ? 'Catégorie modifiée' : 'Catégorie créée', color: 'success', icon: 'i-lucide-check-circle' })
}

// --- Technologies -------------------------------------------------------
const skillOpen = ref(false)
const skillCategoryId = ref('')
const skillEditingId = ref<string | null>(null)
const skillForm = reactive({ name: '', icon: '', highlight: false })

function openSkill(categoryId: string, skill?: Skill) {
  skillCategoryId.value = categoryId
  skillEditingId.value = skill?.id ?? null
  Object.assign(skillForm, skill
    ? { name: skill.name, icon: skill.icon, highlight: skill.highlight }
    : { name: '', icon: '', highlight: false })
  skillOpen.value = true
}

function saveSkill() {
  const category = categories.value.find(c => c.id === skillCategoryId.value)
  if (!category) return
  if (skillEditingId.value) {
    const target = category.skills.find(s => s.id === skillEditingId.value)
    if (target) Object.assign(target, { ...skillForm })
  } else {
    category.skills.push({ id: uid('s'), ...skillForm })
  }
  skillOpen.value = false
  toast.add({ title: skillEditingId.value ? 'Technologie modifiée' : 'Technologie ajoutée', color: 'success', icon: 'i-lucide-check-circle' })
}

// --- Suppression --------------------------------------------------------
const confirmOpen = ref(false)
const pendingDelete = ref<{ category: string, skill?: string, label: string } | null>(null)

function askDelete(category: SkillCategory, skill?: Skill) {
  pendingDelete.value = { category: category.id, skill: skill?.id, label: skill ? skill.name : category.title }
  confirmOpen.value = true
}

function doDelete() {
  const pending = pendingDelete.value
  if (!pending) return
  if (pending.skill) {
    const category = categories.value.find(c => c.id === pending.category)
    if (category) category.skills = category.skills.filter(s => s.id !== pending.skill)
  } else {
    state.value.skillCategories = categories.value.filter(c => c.id !== pending.category)
  }
  toast.add({ title: `« ${pending.label} » supprimé`, color: 'success', icon: 'i-lucide-check-circle' })
}

function move(index: number, direction: -1 | 1) {
  const list = state.value.skillCategories
  const target = index + direction
  if (target < 0 || target >= list.length) return
  const [item] = list.splice(index, 1)
  list.splice(target, 0, item!)
}
</script>

<template>
  <div>
    <AdminPageHeader
      title="Langages & Frameworks"
      description="La stack que vous maîtrisez, regroupée par catégories comme sur l'accueil. Les technologies mises en avant apparaissent en premier plan."
    >
      <UButton
        type="button"
        icon="i-lucide-plus"
        label="Nouvelle catégorie"
        @click="openCategory()"
      />
    </AdminPageHeader>

    <div
      v-if="!categories.length"
      class="p-10 text-center text-sm text-muted rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-700"
    >
      Aucune catégorie. Créez-en une pour commencer.
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <AdminCard
        v-for="(category, index) in categories"
        :key="category.id"
        :title="category.title"
        :description="category.description"
        :icon="category.icon"
      >
        <template #actions>
          <UButton
            type="button"
            color="neutral"
            variant="ghost"
            size="xs"
            icon="i-lucide-arrow-up"
            aria-label="Monter"
            :disabled="index === 0"
            @click="move(index, -1)"
          />
          <UButton
            type="button"
            color="neutral"
            variant="ghost"
            size="xs"
            icon="i-lucide-arrow-down"
            aria-label="Descendre"
            :disabled="index === categories.length - 1"
            @click="move(index, 1)"
          />
          <UButton
            type="button"
            color="neutral"
            variant="ghost"
            size="xs"
            icon="i-lucide-pencil"
            aria-label="Modifier la catégorie"
            @click="openCategory(category)"
          />
          <UButton
            type="button"
            color="error"
            variant="ghost"
            size="xs"
            icon="i-lucide-trash-2"
            aria-label="Supprimer la catégorie"
            @click="askDelete(category)"
          />
        </template>

        <div class="flex flex-wrap gap-2">
          <div
            v-for="skill in category.skills"
            :key="skill.id"
            class="group inline-flex items-center gap-2 pl-3 pr-1 py-1 rounded-xl border text-sm"
            :class="skill.highlight
              ? 'border-primary-500/40 bg-primary/10 text-highlighted'
              : 'border-neutral-200/80 dark:border-neutral-800/80 text-muted'"
          >
            <UIcon
              v-if="skill.icon"
              :name="skill.icon"
              class="size-4"
            />
            <span class="font-medium">{{ skill.name }}</span>
            <UButton
              type="button"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-pencil"
              aria-label="Modifier"
              @click="openSkill(category.id, skill)"
            />
            <UButton
              type="button"
              color="error"
              variant="ghost"
              size="xs"
              icon="i-lucide-x"
              aria-label="Supprimer"
              @click="askDelete(category, skill)"
            />
          </div>
          <UButton
            type="button"
            size="sm"
            color="neutral"
            variant="outline"
            icon="i-lucide-plus"
            label="Ajouter"
            @click="openSkill(category.id)"
          />
        </div>
      </AdminCard>
    </div>

    <!-- Modale catégorie -->
    <UModal
      v-model:open="catOpen"
      :title="catEditingId ? 'Modifier la catégorie' : 'Nouvelle catégorie'"
    >
      <template #body>
        <form
          id="category-form"
          class="space-y-4"
          @submit.prevent="saveCategory"
        >
          <UFormField
            label="Titre"
            required
          >
            <UInput
              v-model="catForm.title"
              placeholder="Ex: Frontend & Web UI"
              required
              class="w-full"
            />
          </UFormField>
          <UFormField label="Description">
            <UTextarea
              v-model="catForm.description"
              :rows="2"
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Icône"
            help="Nom Iconify, ex : i-lucide-server"
          >
            <UInput
              v-model="catForm.icon"
              :icon="catForm.icon || undefined"
              class="w-full"
            />
          </UFormField>
        </form>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton
            color="neutral"
            variant="outline"
            label="Annuler"
            @click="catOpen = false"
          />
          <UButton
            type="submit"
            form="category-form"
            icon="i-lucide-save"
            label="Enregistrer"
          />
        </div>
      </template>
    </UModal>

    <!-- Modale technologie -->
    <UModal
      v-model:open="skillOpen"
      :title="skillEditingId ? 'Modifier la technologie' : 'Nouvelle technologie'"
    >
      <template #body>
        <form
          id="skill-form"
          class="space-y-4"
          @submit.prevent="saveSkill"
        >
          <UFormField
            label="Nom"
            required
          >
            <UInput
              v-model="skillForm.name"
              placeholder="Ex: Nuxt.js"
              required
              class="w-full"
            />
          </UFormField>
          <UFormField
            label="Icône"
            help="Nom Iconify, ex : i-simple-icons-vuedotjs"
          >
            <UInput
              v-model="skillForm.icon"
              :icon="skillForm.icon || undefined"
              class="w-full"
            />
          </UFormField>
          <USwitch
            v-model="skillForm.highlight"
            label="Mettre en avant"
            description="Affichée en premier plan sur le site."
          />
        </form>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton
            color="neutral"
            variant="outline"
            label="Annuler"
            @click="skillOpen = false"
          />
          <UButton
            type="submit"
            form="skill-form"
            icon="i-lucide-save"
            label="Enregistrer"
          />
        </div>
      </template>
    </UModal>

    <AdminConfirm
      v-model:open="confirmOpen"
      :title="`Supprimer « ${pendingDelete?.label} » ?`"
      description="Cette action est définitive."
      @confirm="doDelete"
    />
  </div>
</template>
