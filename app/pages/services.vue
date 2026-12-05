<script setup>
import { services } from '~/data/services'

useSeoMeta({
  title: 'Nos services',
  description:
    'Événements privés, événements professionnels, créations personnalisées et prestations gourmandes : les services de La Maison du Cake.',
  ogTitle: 'Nos services · La Maison du Cake',
})
</script>

<template>
  <div>
    <section class="wrap pb-20 pt-16 md:pt-24">
      <div class="max-w-2xl">
        <p class="eyebrow">Créer des moments qui restent</p>
        <h1 class="text-[56px] md:text-7xl">Nos services</h1>
        <p class="mt-6 max-w-xl text-[17px]">
          De l’anniversaire intime à la réception professionnelle, chaque prestation est conçue avec vous.
        </p>
      </div>
    </section>

    <section class="wrap space-y-32 pb-32 md:space-y-44">
      <ServicesServiceCard
        v-for="(service, i) in services"
        :key="service.id"
        :service="service"
        :reverse="i % 2 === 1"
      />
    </section>

    <HomeFinalCta
      title="Un projet sur mesure ?"
      text="Racontez-nous votre événement : la date, le nombre de convives et vos envies. Nous revenons vers vous avec une proposition."
      cta="Demander un devis"
      to="/contact"
    />
  </div>
</template>
