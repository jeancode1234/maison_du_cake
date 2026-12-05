<script setup>
import { site } from '~/data/site'

useSeoMeta({
  title: 'À propos',
  description:
    'Découvrez la philosophie, le savoir-faire et les valeurs de La Maison du Cake, maison de pâtisserie artisanale contemporaine.',
  ogTitle: 'À propos · La Maison du Cake',
})
</script>

<template>
  <div>
    <section class="wrap pb-20 pt-16 md:pt-24">
      <div class="max-w-3xl">
        <p class="eyebrow">L'esprit de la maison</p>
        <h1 class="text-[56px] md:text-7xl">À propos</h1>
        <p class="mt-6 max-w-xl text-[19px] leading-[1.6]">{{ site.about.intro }}</p>
      </div>
    </section>

    <section class="wrap grid gap-16 pb-28 md:grid-cols-12 md:pb-40">
      <div class="md:col-span-5">
        <div class="sticky top-32">
          <CommonPhotoFrame
            src="/images/a-propos/atelier.jpg"
            alt="Intérieur de l’atelier, plan de travail et matériel de décor"
            ratio="aspect-[4/5]"
          />
        </div>
      </div>

      <div class="space-y-20 md:col-span-6 md:col-start-7">
        <section v-for="section in site.about.sections" :key="section.title">
          <h2 class="text-3xl md:text-4xl">{{ section.title }}</h2>
          <p v-for="(paragraph, i) in section.paragraphs" :key="i" class="mt-5 text-[16px] leading-[1.8]">
            {{ paragraph }}
          </p>
        </section>
      </div>
    </section>

    <section class="bg-cream">
      <div class="wrap py-28 md:py-36">
        <h2 class="max-w-2xl text-4xl md:text-5xl">Nos valeurs</h2>
        <dl class="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="value in site.about.values" :key="value.title" class="border-t border-gold pt-6">
            <dt class="font-display text-2xl">{{ value.title }}</dt>
            <dd class="mt-3 text-[14px] leading-relaxed text-cocoa/70">{{ value.text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="wrap py-28 md:py-36">
      <div class="grid gap-10 md:grid-cols-12">
        <h2 class="text-4xl md:col-span-4 md:text-5xl">Nos engagements</h2>
        <ul class="divide-y divide-cocoa/10 border-y border-cocoa/10 md:col-span-7 md:col-start-6">
          <li v-for="(commitment, i) in site.about.commitments" :key="i" class="py-6 text-[16px] leading-relaxed">
            {{ commitment }}
          </li>
        </ul>
      </div>
    </section>

    <HomeFinalCta />
  </div>
</template>
