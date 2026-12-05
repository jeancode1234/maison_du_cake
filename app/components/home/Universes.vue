<script setup>
import { activities } from '~/data/activities'
</script>

<template>
  <section v-reveal class="wrap py-28 md:py-40">
    <div class="flex flex-col justify-between gap-10 md:flex-row md:items-end">
      <CommonSectionHeading
        eyebrow="Huit savoir-faire d’exception"
        title="Nos univers gourmands"
      />
      <p class="max-w-sm text-[15px] md:text-right">
        De la pièce montée nuptiale aux ateliers d’apprentissage, chaque domaine reflète notre exigence de goût et de détail.
      </p>
    </div>

    <div class="mt-20 grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-4">
      <CommonCategoryCard v-for="(item, i) in activities" :key="item.id" v-reveal :style="{ '--reveal-delay': `${i * 70}ms` }" :item="item" />
    </div>
  </section>
</template>
