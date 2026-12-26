<script setup lang="ts">
const portfolio = await usePortfolio()

const links = computed(() => socialButtons(portfolio.value.profile.socials))
const credits = computed(() => `© ${new Date().getFullYear()} ${portfolio.value.profile.fullName}`)
</script>

<template>
  <UFooter
    class="z-10 bg-default"
    :ui="{ left: 'text-muted text-xs' }"
  >
    <template #left>
      {{ credits }}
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
