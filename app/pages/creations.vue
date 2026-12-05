<script setup>
import { products, categories } from '~/data/products'

const route = useRoute()
const { build } = useWhatsApp()

const categoryIds = categories.map((c) => c.id)
const fromQuery = (value) => (categoryIds.includes(value) ? value : 'tous')

const active = ref(fromQuery(route.query.categorie))
watch(
  () => route.query.categorie,
  (value) => {
    active.value = fromQuery(value)
  },
)

const filtered = computed(() =>
  active.value === 'tous' ? products : products.filter((p) => p.category === active.value),
)

const lightboxIndex = ref(null)
const lightboxItems = computed(() =>
  filtered.value.map((p) => ({ src: p.image, alt: p.alt, name: p.name, description: p.description })),
)

useSeoMeta({
  title: 'Nos créations',
  description:
    'Gâteaux personnalisés, pâtisseries, wedding cakes, cupcakes et petites gourmandises : découvrez les créations de La Maison du Cake.',
  ogTitle: 'Nos créations · La Maison du Cake',
})
</script>

<template>
  <div>
    <section class="wrap pb-16 pt-16 md:pt-24">
      <div class="max-w-2xl">
        <p class="eyebrow">Le catalogue de la maison</p>
        <h1 class="text-[56px] md:text-7xl">Nos créations</h1>
        <p class="mt-6 max-w-xl text-[17px]">
          Des pièces façonnées avec soin. Choisissez une catégorie, puis demandez votre création sur WhatsApp.
        </p>
      </div>
    </section>

    <section class="wrap pb-32">
      <ProductsCategoryFilter v-model="active" :categories="categories" />

      <p v-if="!filtered.length" class="py-24 text-center font-display text-2xl italic text-cocoa/60">
        Aucune création dans cette catégorie pour le moment.
      </p>

      <div v-else class="mt-16 grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        <ProductsProductCard
          v-for="(product, i) in filtered"
          :key="product.id"
          :product="product"
          show-order
          @open="lightboxIndex = i"
        />
      </div>

      <div class="mt-32 flex flex-col gap-8 border-t border-cocoa/10 pt-14 md:flex-row md:items-center md:justify-between">
        <p class="font-display text-3xl md:text-4xl">Une création en tête ? Parlons-en.</p>
        <CommonWhatsappButton
          label="Demander un devis sur WhatsApp"
          :message="'Bonjour, je souhaite échanger au sujet d’une création.'"
        />
      </div>
    </section>

    <CommonLightbox v-model="lightboxIndex" :items="lightboxItems" />
  </div>
</template>
