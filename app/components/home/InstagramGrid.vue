<script setup>
import { site } from '~/data/site'
import { gallery } from '~/data/gallery'

const tiles = gallery.slice(0, 4)
</script>

<template>
  <section v-reveal class="wrap py-28 md:py-40">
    <div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <CommonSectionHeading eyebrow="Sur Instagram" title="Instants d’atelier" />
      <a
        v-if="site.social.instagram"
        :href="site.social.instagram"
        target="_blank"
        rel="noopener"
        class="text-link"
      >
        Suivre sur Instagram
      </a>
    </div>

    <div class="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      <CommonPhotoFrame
        v-for="(tile, i) in tiles"
        :key="tile.id"
        v-reveal
        :style="{ '--reveal-delay': `${i * 80}ms` }"
        :src="tile.image"
        :alt="tile.alt"
        ratio="aspect-square"
        class="group"
      />
    </div>
  </section>
</template>
