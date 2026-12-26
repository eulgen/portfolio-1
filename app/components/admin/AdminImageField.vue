<script setup lang="ts">
const props = defineProps<{
  label?: string
  accept?: string
  /** Affiche un aperçu rond (photo de profil / logo) plutôt qu'un cadre large */
  shape?: 'square' | 'wide'
  hint?: string
}>()

const model = defineModel<string>({ default: '' })
const input = ref<HTMLInputElement>()
const toast = useToast()
const upload = useUpload()

const uploading = ref(false)

async function onFile(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  if (file.size > 2 * 1024 * 1024) {
    toast.add({ title: 'Fichier trop lourd', description: 'Taille maximale : 2 Mo.', color: 'error' })
    target.value = ''
    return
  }
  uploading.value = true
  try {
    model.value = await upload(file)
  } catch (error: any) {
    toast.add({ title: 'Import impossible', description: apiErrorMessage(error), color: 'error' })
  } finally {
    uploading.value = false
    target.value = ''
  }
}

const isWide = computed(() => props.shape === 'wide')
const isFile = computed(() => Boolean(props.accept && !props.accept.startsWith('image')))
</script>

<template>
  <UFormField
    :label="label"
    :help="hint"
  >
    <div class="flex items-start gap-4">
      <div
        class="shrink-0 overflow-hidden border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-muted"
        :class="isWide ? 'w-40 h-24 rounded-xl' : 'size-20 rounded-2xl'"
      >
        <UIcon
          v-if="model && isFile"
          name="i-lucide-file-text"
          class="size-7 text-primary"
        />
        <img
          v-else-if="model"
          :src="model"
          alt="Aperçu"
          class="size-full object-cover"
        >
        <UIcon
          v-else
          name="i-lucide-image"
          class="size-6"
        />
      </div>

      <div class="flex-1 space-y-2 min-w-0">
        <UInput
          v-model="model"
          :placeholder="isFile ? 'https://… ou /cv.pdf' : 'https://… ou /chemin/image.jpg'"
          class="w-full"
        />
        <div class="flex items-center gap-2">
          <UButton
            type="button"
            size="xs"
            color="neutral"
            variant="outline"
            icon="i-lucide-upload"
            :loading="uploading"
            :label="isFile ? 'Importer un fichier' : 'Importer'"
            @click="input?.click()"
          />
          <UButton
            v-if="model"
            type="button"
            size="xs"
            color="neutral"
            variant="ghost"
            icon="i-lucide-trash-2"
            label="Retirer"
            @click="model = ''"
          />
        </div>
        <input
          ref="input"
          type="file"
          class="hidden"
          :accept="accept || 'image/jpeg,image/png,image/webp,image/gif'"
          @change="onFile"
        >
      </div>
    </div>
  </UFormField>
</template>
