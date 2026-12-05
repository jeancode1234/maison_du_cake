<script setup>
import { products } from '~/data/products'

const featured = products.filter((p) => p.featured).slice(0, 3)
</script>

<template>
  <section v-reveal class="bg-cream">
    <div class="wrap py-28 md:py-40">
      <div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <CommonSectionHeading eyebrow="Sélection de la maison" title="Créations à découvrir" />
        <NuxtLink to="/creations" class="text-link">Voir tout le catalogue</NuxtLink>
      </div>

      <div class="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-3">
        <ProductsProductCard
          v-for="(product, i) in featured"
          :key="product.id"
          v-reveal
          :style="{ '--reveal-delay': `${i * 100}ms` }"
          :product="product"
          :to="`/creations?categorie=${product.category}`"
        />
      </div>
    </div>
  </section>
</template>
