<script setup lang="ts">
defineProps<{
  title: string
  description: string
  confirmLabel?: string
}>()

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: [] }>()

function confirm() {
  emit('confirm')
  open.value = false
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="title"
    :description="description"
  >
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton
          color="neutral"
          variant="outline"
          label="Annuler"
          @click="open = false"
        />
        <UButton
          color="error"
          icon="i-lucide-trash-2"
          :label="confirmLabel || 'Supprimer'"
          @click="confirm"
        />
      </div>
    </template>
  </UModal>
</template>
