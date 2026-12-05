<script setup>
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-vue-next'
import { testimonials } from '~/data/testimonials'

const hasDemo = testimonials.some((t) => t.demo)
const active = ref(0)
const paused = ref(false)
let timer

const current = computed(() => testimonials[active.value] || testimonials[0])

const goTo = (index) => {
  active.value = (index + testimonials.length) % testimonials.length
}

const next = () => goTo(active.value + 1)
const previous = () => goTo(active.value - 1)

const startAutoplay = () => {
  clearInterval(timer)
  timer = window.setInterval(() => {
    if (!paused.value) next()
  }, 6500)
}

onMounted(startAutoplay)
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section v-reveal class="bg-cream">
    <div class="wrap py-28 md:py-40">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <CommonSectionHeading eyebrow="Retours et confiance" title="Témoignages clients" />
        <p v-if="hasDemo" class="text-[13px] text-cocoa/50">Contenu de démonstration, à remplacer par des avis authentiques.</p>
      </div>

      <div
        class="relative mt-20 overflow-hidden rounded-[18px] border border-gold/25 bg-white shadow-[0_24px_80px_rgba(73,54,58,.08)]"
        @mouseenter="paused = true"
        @mouseleave="paused = false"
      >
        <div class="grid min-h-[340px] md:grid-cols-[.8fr_1.6fr]">
          <div class="relative hidden overflow-hidden bg-cocoa p-10 text-cream md:flex md:flex-col md:justify-between">
            <div class="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-gold/30" aria-hidden="true" />
            <div class="absolute -bottom-20 -left-16 h-52 w-52 rounded-full border border-blush/20" aria-hidden="true" />
            <Quote class="relative h-10 w-10 text-gold" stroke-width="1" />
            <div class="relative">
              <p class="eyebrow text-blush">La voix de nos clients</p>
              <p class="mt-4 max-w-[210px] font-display text-3xl leading-tight text-cream">Des moments doux, imaginés avec vous.</p>
            </div>
          </div>

          <div class="relative flex flex-col justify-between p-8 sm:p-12 md:p-16">
            <div class="flex items-center justify-between">
              <div class="flex gap-1 text-gold" aria-label="5 étoiles sur 5">
                <Star v-for="star in 5" :key="star" class="h-4 w-4 fill-current" stroke-width="1.4" />
              </div>
              <span class="text-[11px] tracking-[0.14em] text-cocoa/40">0{{ active + 1 }} / 0{{ testimonials.length }}</span>
            </div>

            <Transition name="testimonial" mode="out-in">
              <figure :key="active" class="py-10">
                <blockquote class="max-w-3xl font-display text-[30px] leading-[1.12] text-cocoa sm:text-[42px] md:text-[48px]">
                  “{{ current.quote }}”
                </blockquote>
                <figcaption class="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                  <span class="font-medium text-cocoa">{{ current.author }}</span>
                  <span class="h-px w-8 bg-gold" aria-hidden="true" />
                  <span class="text-cocoa/55">{{ current.occasion }}</span>
                </figcaption>
              </figure>
            </Transition>

            <div class="flex items-center justify-between gap-6 border-t border-cocoa/10 pt-6">
              <div class="flex gap-2" aria-label="Choisir un témoignage">
                <button
                  v-for="(item, i) in testimonials"
                  :key="i"
                  type="button"
                  class="h-1.5 rounded-full transition-all duration-500"
                  :class="i === active ? 'w-10 bg-gold' : 'w-1.5 bg-cocoa/20 hover:bg-cocoa/40'"
                  :aria-label="`Afficher le témoignage ${i + 1}`"
                  :aria-current="i === active ? 'true' : undefined"
                  @click="goTo(i)"
                />
              </div>
              <div class="flex gap-2">
                <button type="button" class="rounded-full border border-cocoa/15 p-3 text-cocoa transition hover:border-gold hover:text-gold" aria-label="Témoignage précédent" @click="previous">
                  <ChevronLeft class="h-4 w-4" />
                </button>
                <button type="button" class="rounded-full border border-cocoa/15 p-3 text-cocoa transition hover:border-gold hover:text-gold" aria-label="Témoignage suivant" @click="next">
                  <ChevronRight class="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>
