<script setup lang="ts">
import { SOCIAL_ICONS } from '~/utils/adminTypes'

const portfolio = await usePortfolio()
const profile = computed(() => portfolio.value.profile)

usePageSeo(SEO.contact)

const form = reactive({
  fullName: '',
  email: '',
  subject: '',
  message: '',
  // champ piège pour les robots : invisible et jamais rempli par un visiteur
  website: ''
})

const isSubmitting = ref(false)

const { $api } = useNuxtApp()

async function handleSubmit() {
  if (!form.fullName || !form.email || !form.subject || !form.message) return
  isSubmitting.value = true
  try {
    await $api('/api/contact', { method: 'POST', body: form, successKey: 'CONTACT' })
    Object.assign(form, { fullName: '', email: '', subject: '', message: '', website: '' })
  } catch {
    // le message d'erreur est affiché par l'intercepteur, la saisie est conservée
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <UPage>
    <UPageHero
      title="Contact & Coordonnées"
      description="Un projet backend, une opportunité de collaboration ou une question ? N'hésitez pas à me contacter."
      :ui="{
        title: 'mx-0! text-left text-3xl sm:text-4xl font-bold',
        description: 'mx-0! text-left mt-2 text-muted'
      }"
    />

    <UPageSection :ui="{ container: 'pt-0! space-y-12' }">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Contact Coordinates Column -->
        <div class="space-y-6 lg:col-span-1">
          <div class="p-6 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-6">
            <h3 class="text-lg font-bold text-highlighted">
              Mes Coordonnées
            </h3>

            <div class="space-y-4">
              <!-- Email -->
              <div class="flex items-start gap-3 text-sm">
                <div class="p-2.5 rounded-xl bg-primary-500/10 text-primary mt-0.5">
                  <UIcon
                    name="i-lucide-mail"
                    class="size-4"
                  />
                </div>
                <div>
                  <p class="text-xs text-muted font-medium">
                    Email
                  </p>
                  <ULink
                    :to="`mailto:${profile.email}`"
                    class="font-medium text-highlighted hover:underline"
                  >
                    {{ profile.email }}
                  </ULink>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-3 text-sm">
                <div class="p-2.5 rounded-xl bg-success-500/10 text-success mt-0.5">
                  <UIcon
                    name="i-lucide-phone"
                    class="size-4"
                  />
                </div>
                <div>
                  <p class="text-xs text-muted font-medium">
                    Téléphone
                  </p>
                  <ULink
                    :to="`tel:${profile.phone.replace(/[^+\d]/g, '')}`"
                    class="font-medium text-highlighted hover:underline"
                  >
                    {{ profile.phone }}
                  </ULink>
                </div>
              </div>

              <!-- Location -->
              <div class="flex items-start gap-3 text-sm">
                <div class="p-2.5 rounded-xl bg-warning-500/10 text-warning mt-0.5">
                  <UIcon
                    name="i-lucide-map-pin"
                    class="size-4"
                  />
                </div>
                <div>
                  <p class="text-xs text-muted font-medium">
                    Localisation
                  </p>
                  <p class="font-medium text-highlighted">
                    {{ profile.location }}
                  </p>
                </div>
              </div>

              <!-- Réseaux sociaux -->
              <div
                v-for="social in profile.socials"
                :key="social.id"
                class="flex items-start gap-3 text-sm"
              >
                <div class="p-2.5 rounded-xl bg-info-500/10 text-info mt-0.5">
                  <UIcon
                    :name="SOCIAL_ICONS[social.network] || 'i-lucide-link'"
                    class="size-4"
                  />
                </div>
                <div class="min-w-0">
                  <p class="text-xs text-muted font-medium">
                    {{ social.network }}
                  </p>
                  <ULink
                    :to="social.url"
                    target="_blank"
                    class="font-medium text-highlighted hover:underline break-all"
                  >
                    {{ social.url.replace(/^https?:\/\/(www\.)?/, '') }}
                  </ULink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form Column -->
        <div class="lg:col-span-2">
          <div class="p-6 sm:p-8 rounded-2xl border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-neutral-900/50">
            <h3 class="text-xl font-bold text-highlighted mb-2">
              Envoyer un message
            </h3>
            <p class="text-sm text-muted mb-6">
              Remplissez le formulaire ci-dessous et je vous répondrai dans les plus brefs délais.
            </p>

            <form
              class="space-y-5"
              @submit.prevent="handleSubmit"
            >
              <input
                v-model="form.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
                class="absolute -left-[9999px] size-px"
              >

              <!-- Full Name -->
              <div class="space-y-1.5">
                <label class="block text-sm font-medium text-highlighted">
                  Nom complet <span class="text-error">*</span>
                </label>
                <UInput
                  v-model="form.fullName"
                  :maxlength="100"
                  placeholder="Ex: Jean Dupont"
                  icon="i-lucide-user"
                  required
                  class="w-full"
                />
              </div>

              <!-- Email Address -->
              <div class="space-y-1.5">
                <label class="block text-sm font-medium text-highlighted">
                  Adresse email <span class="text-error">*</span>
                </label>
                <UInput
                  v-model="form.email"
                  :maxlength="254"
                  type="email"
                  placeholder="votre.email@exemple.com"
                  icon="i-lucide-mail"
                  required
                  class="w-full"
                />
              </div>

              <!-- Objet / Sujet -->
              <div class="space-y-1.5">
                <label class="block text-sm font-medium text-highlighted">
                  Objet <span class="text-error">*</span>
                </label>
                <UInput
                  v-model="form.subject"
                  :maxlength="150"
                  placeholder="Ex: Proposition de projet, opportunité d'emploi..."
                  icon="i-lucide-tag"
                  required
                  class="w-full"
                />
              </div>

              <!-- Message -->
              <div class="space-y-1.5">
                <label class="block text-sm font-medium text-highlighted">
                  Message <span class="text-error">*</span>
                </label>
                <UTextarea
                  v-model="form.message"
                  :maxlength="5000"
                  placeholder="Parlez-moi de votre projet ou posez votre question..."
                  :rows="5"
                  required
                  class="w-full"
                />
              </div>

              <!-- Submit button -->
              <div class="pt-2">
                <AppButton
                  type="submit"
                  color="primary"
                  size="lg"
                  icon="i-lucide-send"
                  :loading="isSubmitting"
                  label="Envoyer le message"
                  class="cursor-pointer"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>
