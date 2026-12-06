<script setup>
defineProps({
  title: { type: String, default: 'Une envie gourmande ? Donnons vie à vos idées.' },
  text: {
    type: String,
    default: 'Partagez-nous la date de votre événement, le nombre de convives et vos inspirations pour recevoir une proposition personnalisée.',
  },
  cta: { type: String, default: 'Passer une commande' },
  to: { type: String, default: '/contact' },
})
</script>

<template>
  <section v-reveal class="bg-blush text-cocoa">
    <div class="wrap flex flex-col items-center py-28 text-center md:py-40">
      <span class="h-px w-16 bg-gold" aria-hidden="true" />
      <h2 class="mt-12 max-w-3xl text-4xl text-cocoa md:text-6xl">{{ title }}</h2>
      <p class="mt-8 max-w-lg text-[16px] leading-relaxed text-cocoa/70">{{ text }}</p>
      <NuxtLink :to="to" class="btn-light mt-12">{{ cta }}</NuxtLink>
    </div>
  </section>
</template>
