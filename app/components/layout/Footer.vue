<script setup>
import { site } from '~/data/site'
import { activities } from '~/data/activities'

const year = new Date().getFullYear()
const socials = Object.entries(site.social).filter(([, url]) => url)
const hasContact = Object.values(site.contact).some(Boolean) || site.hours.length
</script>

<template>
  <footer class="bg-cocoa text-cream">
    <div class="wrap grid gap-14 py-20 md:grid-cols-12">
      <div class="md:col-span-4">
        <CommonLogo inverse />
        <p class="mt-6 max-w-xs text-[14px] leading-relaxed text-cream/70">{{ site.description }}</p>
        <p class="mt-8 font-display text-2xl italic text-blush">{{ site.signature }}</p>
      </div>

      <nav class="md:col-span-2 md:col-start-6" aria-label="Pied de page">
        <h2 class="text-[13px] font-medium text-blush/80">Navigation</h2>
        <ul class="mt-5 space-y-3 text-[14px]">
          <li v-for="item in site.navigation" :key="item.to">
            <NuxtLink :to="item.to" class="text-cream/70 transition hover:text-cream">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="md:col-span-3">
        <h2 class="text-[13px] font-medium text-blush/80">Nos univers</h2>
        <ul class="mt-5 space-y-3 text-[14px]">
          <li v-for="activity in activities" :key="activity.id">
            <NuxtLink :to="activity.to" class="text-cream/70 transition hover:text-cream">{{ activity.title }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div class="md:col-span-3">
        <h2 class="text-[13px] font-medium text-blush/80">Coordonnées</h2>
        <ul class="mt-5 space-y-3 text-[14px] text-cream/70">
          <li v-if="site.contact.phone">{{ site.contact.phone }}</li>
          <li v-if="site.contact.email">{{ site.contact.email }}</li>
          <li v-if="site.contact.address">{{ site.contact.address }}</li>
          <li v-for="h in site.hours" :key="h.days">{{ h.days }} · {{ h.time }}</li>
          <li v-if="!hasContact">
            <NuxtLink to="/contact" class="transition hover:text-cream">Nous écrire</NuxtLink>
          </li>
        </ul>
        <ul v-if="socials.length" class="mt-6 flex gap-6 text-[14px]">
          <li v-for="([name, url]) in socials" :key="name">
            <a :href="url" target="_blank" rel="noopener" class="capitalize text-cream/70 transition hover:text-cream">{{ name }}</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="wrap flex flex-col gap-3 border-t border-cream/10 py-7 text-[12px] text-cream/55 md:flex-row md:justify-between">
      <p>© {{ year }} La Maison du Cake. Tous droits réservés.</p>
      <p>Pâtisserie artisanale · Commandes sur demande</p>
    </div>
  </footer>
</template>
