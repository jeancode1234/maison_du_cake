<script setup>
import { gallery } from '~/data/gallery'
import { categories } from '~/data/products'

const active = ref('tous')
const lightboxIndex = ref(null)

const filtered = computed(() =>
  active.value === 'tous' ? gallery : gallery.filter((g) => g.category === active.value),
)

const lightboxItems = computed(() =>
  filtered.value.map((g) => ({ src: g.image, alt: g.alt, name: g.name, description: g.description })),
)

useSeoMeta({
  title: 'Galerie',
  description:
    'Galerie photographique des réalisations de La Maison du Cake : gâteaux personnalisés, wedding cakes, pâtisseries et cupcakes.',
  ogTitle: 'Galerie · La Maison du Cake',
})
</script>

<template>
  <div>
    <section class="wrap pb-16 pt-16 md:pt-24">
      <div class="max-w-2xl">
        <p class="eyebrow">L'œil avant tout</p>
        <h1 class="text-[56px] md:text-7xl">Galerie</h1>
        <p class="mt-6 max-w-xl text-[17px]">
          Nos réalisations en images. Cliquez sur une photographie pour l’agrandir et naviguer d’une création à l’autre.
        </p>
      </div>
    </section>

    <section class="wrap pb-32">
      <ProductsCategoryFilter v-model="active" :categories="categories" />

      <div class="mt-16">
        <GalleryGalleryGrid :items="filtered" @open="(i) => (lightboxIndex = i)" />
      </div>
    </section>

    <CommonLightbox v-model="lightboxIndex" :items="lightboxItems" />
  </div>
</template>
