<script setup>
import { site } from '~/data/site'

useSeoMeta({
  title: 'Pâtisserie artisanale et cake design',
  description: site.description,
  ogTitle: 'La Maison du Cake',
  ogDescription: site.signature,
  ogType: 'website',
})
</script>

<template>
  <div>
    <HomeHero />
    <HomeUniverses />
    <HomeFeaturedCreations />
    <HomeSavoir />
    <HomeEvents />
    <HomeInstagramGrid />
    <HomeTestimonials />
    <HomeFinalCta />
  </div>
</template>
