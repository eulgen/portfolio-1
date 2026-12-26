<script setup lang="ts">
import { SOCIAL_ICONS } from '~/utils/adminTypes'

const { footer } = useAppConfig()
const portfolio = await usePortfolio()

const links = computed(() => portfolio.value.profile.socials
  .filter(s => s.url)
  .map(s => ({
    'icon': SOCIAL_ICONS[s.network] || 'i-lucide-link',
    'to': s.url,
    'target': '_blank',
    'aria-label': s.network
  })))
</script>

<template>
  <UFooter
    class="z-10 bg-default"
    :ui="{ left: 'text-muted text-xs' }"
  >
    <template #left>
      {{ footer.credits }}
    </template>

    <template #right>
      <template v-if="links.length">
        <AppButton
          v-for="(link, index) of links"
          :key="index"
          v-bind="{ size: 'xs', color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>
  </UFooter>
</template>
