<script setup>
import { site } from '~/data/site'

useSeoMeta({
  title: 'Contact et commandes',
  description:
    'Passez votre commande ou demandez un devis à La Maison du Cake : formulaire de commande et contact WhatsApp.',
  ogTitle: 'Contact · La Maison du Cake',
})

const infos = computed(() => [
  { label: 'Téléphone', value: site.contact.phone },
  { label: 'E-mail', value: site.contact.email },
  { label: 'Adresse', value: site.contact.address },
])
</script>

<template>
  <div>
    <section class="wrap grid items-end gap-12 pb-16 pt-16 md:grid-cols-12 md:pt-24">
      <div class="max-w-2xl md:col-span-7">
        <p class="eyebrow">Parlons de votre projet</p>
        <h1 class="text-[56px] md:text-7xl">Contact et commandes</h1>
        <p class="mt-6 max-w-xl text-[17px]">
          Décrivez votre projet dans le formulaire, puis ouvrez la conversation sur WhatsApp.
        </p>
      </div>
      <div class="md:col-span-4 md:col-start-9">
        <CommonPhotoFrame
          src="/images/creations/gateau-rose-personnalise.jpg"
          alt="Gâteau personnalisé rose poudré aux finitions délicates"
          ratio="aspect-[4/3]"
        />
      </div>
    </section>

    <section class="wrap grid gap-16 pb-32 md:grid-cols-12">
      <aside class="md:col-span-4">
        <dl class="space-y-8">
          <div v-for="info in infos" :key="info.label" class="border-t border-cocoa/10 pt-6">
            <dt class="text-[13px] text-cocoa/55">{{ info.label }}</dt>
            <dd class="mt-2 text-[16px]">
              <span v-if="info.value">{{ info.value }}</span>
              <span v-else class="text-cocoa/40">À renseigner</span>
            </dd>
          </div>

          <div class="border-t border-cocoa/10 pt-6">
            <dt class="text-[13px] text-cocoa/55">Horaires</dt>
            <dd class="mt-2 space-y-1 text-[16px]">
              <template v-if="site.hours.length">
                <p v-for="h in site.hours" :key="h.days">{{ h.days }} · {{ h.time }}</p>
              </template>
              <span v-else class="text-cocoa/40">À renseigner</span>
            </dd>
          </div>

          <div class="border-t border-cocoa/10 pt-6">
            <dt class="text-[13px] text-cocoa/55">WhatsApp</dt>
            <dd class="mt-3">
              <CommonWhatsappButton label="Écrire sur WhatsApp" variant="link" />
            </dd>
          </div>

          <div v-if="site.social.instagram || site.social.facebook || site.social.tiktok" class="border-t border-cocoa/10 pt-6">
            <dt class="text-[13px] text-cocoa/55">Réseaux sociaux</dt>
            <dd class="mt-2 flex flex-wrap gap-6 text-[16px]">
              <a v-if="site.social.instagram" :href="site.social.instagram" target="_blank" rel="noopener" class="text-link">Instagram</a>
              <a v-if="site.social.facebook" :href="site.social.facebook" target="_blank" rel="noopener" class="text-link">Facebook</a>
              <a v-if="site.social.tiktok" :href="site.social.tiktok" target="_blank" rel="noopener" class="text-link">TikTok</a>
            </dd>
          </div>
        </dl>
      </aside>

      <div class="md:col-span-7 md:col-start-6">
        <h2 class="text-3xl md:text-4xl">Formulaire de commande</h2>
        <div class="mt-10">
          <ContactOrderForm />
        </div>
      </div>
    </section>
  </div>
</template>
