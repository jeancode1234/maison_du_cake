<script setup>
import { ArrowUpRight, CalendarDays, ChevronRight, Clock3 } from 'lucide-vue-next'
import { gallery } from '~/data/gallery'

const active = ref('tous')
const lightboxIndex = ref(null)
const heroSlide = ref(0)
let heroTimer

const heroImages = [
  { src: 'https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=1800&q=88', alt: 'Gâteau sculptural rose poudré' },
  { src: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1800&q=88', alt: 'Wedding cake aux fleurs blanches' },
  { src: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1800&q=88', alt: 'Entremets rose et litchi' },
  { src: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1800&q=88', alt: 'Macarons en coffret' },
]

onMounted(() => {
  heroTimer = window.setInterval(() => {
    heroSlide.value = (heroSlide.value + 1) % heroImages.length
  }, 5600)
})

onBeforeUnmount(() => clearInterval(heroTimer))

const editorial = [
  { id: 'coulisses-geste', category: 'atelier', label: 'Dans l’atelier', title: 'Le geste précis, avant la pièce d’exception', excerpt: 'Matières, textures et finitions : les détails qui donnent à chaque création son caractère.', date: '12.06.2024', readTime: '4 min de lecture', image: '/images/savoir/artisan-feuille-or.jpg', alt: 'Geste précis d’un artisan pâtissier sur une création délicate', featured: true },
  { id: 'table-fete', category: 'inspirations', label: 'Inspirations', title: 'Composer une table douce et inoubliable', excerpt: 'Une palette, quelques matières et la bonne pièce centrale pour créer une atmosphère cohérente.', date: '04.06.2024', readTime: '3 min de lecture', image: '/images/evenements/reception-buffet.jpg', alt: 'Table de réception avec créations pâtissières raffinées' },
  { id: 'wedding-minimal', category: 'mariage', label: 'Mariage', title: 'Le wedding cake minimaliste', excerpt: 'Des volumes calmes, des fleurs choisies et une élégance qui laisse toute sa place au goût.', date: '28.05.2024', readTime: '5 min de lecture', image: '/images/galerie/g8.jpg', alt: 'Wedding cake blanc aux fleurs fraîches' },
  { id: 'saveurs-saison', category: 'savoir-faire', label: 'Savoir-faire', title: 'Quand la saison inspire la pâtisserie', excerpt: 'Framboise, figue, vanille : construire un dessert autour d’une saveur juste et lisible.', date: '19.05.2024', readTime: '4 min de lecture', image: '/images/galerie/g3.jpg', alt: 'Entremets rose et litchi présenté avec élégance' },
]

const filters = [
  { id: 'tous', label: 'Tout le journal' },
  { id: 'atelier', label: 'Dans l’atelier' },
  { id: 'inspirations', label: 'Inspirations' },
  { id: 'mariage', label: 'Mariage' },
  { id: 'savoir-faire', label: 'Savoir-faire' },
]

const posts = computed(() => active.value === 'tous' ? editorial : editorial.filter((post) => post.category === active.value))
const featured = editorial.find((post) => post.featured)
const galleryItems = computed(() => gallery.map((item) => ({ src: item.image, alt: item.alt, name: item.name, description: item.description })))

useSeoMeta({
  title: 'Le journal de la maison',
  description: 'Le journal de La Maison du Cake : inspirations, savoir-faire, coulisses et histoires gourmandes.',
  ogTitle: 'Le journal · La Maison du Cake',
})
</script>

<template>
  <div>
    <section class="relative min-h-[620px] overflow-hidden bg-cocoa text-cream md:min-h-[680px]">
      <div class="absolute inset-0" aria-hidden="true">
        <TransitionGroup name="hero-slide">
          <img
            v-for="(image, index) in heroImages"
            v-show="heroSlide === index"
            :key="image.src"
            :src="image.src"
            :alt="image.alt"
            class="absolute inset-0 h-full w-full object-cover"
            :class="heroSlide === index ? 'hero-slide-active' : ''"
          >
        </TransitionGroup>
        <div class="absolute inset-0 bg-cocoa/25" />
        <div class="absolute inset-0 bg-gradient-to-r from-cocoa/70 via-cocoa/25 to-transparent" />
      </div>
      <div class="absolute -right-24 -top-28 h-80 w-80 rounded-full border border-gold/25" aria-hidden="true" />
      <div class="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full border border-blush/10" aria-hidden="true" />
      <div class="wrap relative z-10 grid min-h-[620px] gap-12 py-24 md:min-h-[680px] md:grid-cols-12 md:items-end md:py-32">
        <div class="md:col-span-8">
          <p class="eyebrow text-blush">Le journal de la maison</p>
          <h1 class="mt-5 max-w-4xl text-6xl leading-[.9] text-cream md:text-8xl">Des histoires à déguster.</h1>
          <p class="mt-8 max-w-xl text-[17px] leading-relaxed text-cream/70">Coulisses, inspirations et savoir-faire : entrez dans l’univers sensible de La Maison du Cake.</p>
        </div>
        <div class="md:col-span-3 md:col-start-10">
          <p class="border-l border-gold pl-5 font-display text-2xl italic leading-tight text-blush">L’art du cake, raconté avec douceur.</p>
        </div>
        <div class="flex items-center gap-2 md:col-span-12">
          <button
            v-for="(_, index) in heroImages"
            :key="index"
            type="button"
            class="h-1 rounded-full transition-all duration-700"
            :class="heroSlide === index ? 'w-10 bg-gold' : 'w-2 bg-cream/40 hover:bg-cream/70'"
            :aria-label="`Afficher la photo ${index + 1}`"
            :aria-current="heroSlide === index ? 'true' : undefined"
            @click="heroSlide = index"
          />
        </div>
      </div>
    </section>

    <main class="wrap py-24 md:py-36">
      <section class="grid items-center gap-10 md:grid-cols-12" v-reveal>
        <div class="relative md:col-span-7">
          <CommonPhotoFrame :src="featured.image" :alt="featured.alt" ratio="aspect-[4/3]" />
          <span class="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[10px] font-medium uppercase tracking-[.16em] text-cocoa shadow-sm">À la une</span>
        </div>
        <article class="md:col-span-4 md:col-start-9">
          <p class="eyebrow">{{ featured.label }}</p>
          <h2 class="mt-5 text-4xl leading-tight md:text-5xl">{{ featured.title }}</h2>
          <p class="mt-6 text-[16px] leading-relaxed">{{ featured.excerpt }}</p>
          <div class="mt-8 flex items-center gap-4 text-[12px] text-cocoa/50">
            <span class="inline-flex items-center gap-2"><CalendarDays class="h-4 w-4 text-gold" />{{ featured.date }}</span>
            <span class="inline-flex items-center gap-2"><Clock3 class="h-4 w-4 text-gold" />{{ featured.readTime }}</span>
          </div>
          <button type="button" class="text-link mt-9" @click="lightboxIndex = 0">Lire l’article <ArrowUpRight class="h-4 w-4" /></button>
        </article>
      </section>

      <section class="mt-32 md:mt-44" v-reveal>
        <div class="flex flex-col justify-between gap-8 border-b border-cocoa/10 pb-8 md:flex-row md:items-end">
          <div>
            <p class="eyebrow">Notes, idées et inspirations</p>
            <h2 class="mt-4 text-4xl md:text-5xl">À lire en ce moment</h2>
          </div>
          <nav class="flex flex-wrap gap-x-6 gap-y-3" aria-label="Filtrer les articles">
            <button v-for="filter in filters" :key="filter.id" type="button" class="text-[12px] transition" :class="active === filter.id ? 'font-medium text-cocoa' : 'text-cocoa/45 hover:text-cocoa'" @click="active = filter.id">{{ filter.label }}</button>
          </nav>
        </div>

        <TransitionGroup name="journal" tag="div" class="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-3">
          <article v-for="post in posts" :key="post.id" class="group">
            <div class="relative overflow-hidden rounded-[12px]">
              <CommonPhotoFrame :src="post.image" :alt="post.alt" ratio="aspect-[4/3]" />
              <span class="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] uppercase tracking-[.14em] text-cocoa">{{ post.label }}</span>
            </div>
            <div class="mt-6 flex items-center gap-3 text-[11px] text-cocoa/45"><span>{{ post.date }}</span><span class="h-px w-5 bg-gold/70" /><span>{{ post.readTime }}</span></div>
            <h3 class="mt-3 text-3xl leading-tight transition duration-500 group-hover:text-gold">{{ post.title }}</h3>
            <p class="mt-3 text-[14px] leading-relaxed text-cocoa/65">{{ post.excerpt }}</p>
            <button type="button" class="mt-5 inline-flex items-center gap-2 text-[12px] font-medium text-cocoa transition hover:text-gold" @click="lightboxIndex = gallery.findIndex((item) => item.image === post.image)">
              Découvrir <ChevronRight class="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </article>
        </TransitionGroup>
      </section>

      <section class="mt-32 border-t border-cocoa/10 pt-10 md:mt-44" v-reveal>
        <div class="flex items-end justify-between gap-6">
          <div>
            <p class="eyebrow">Le regard de la maison</p>
            <h2 class="mt-4 text-4xl md:text-5xl">Fragments visuels</h2>
          </div>
          <span class="hidden text-[12px] text-cocoa/45 md:block">Cliquer pour agrandir</span>
        </div>
        <div class="mt-12"><GalleryGalleryGrid :items="galleryItems" @open="(i) => (lightboxIndex = i)" /></div>
      </section>
    </main>

    <section class="bg-blush/35" v-reveal>
      <div class="wrap flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-center md:py-28">
        <div>
          <p class="eyebrow">Une idée à partager ?</p>
          <h2 class="mt-4 max-w-xl text-4xl md:text-5xl">Écrivons la prochaine histoire ensemble.</h2>
        </div>
        <NuxtLink to="/contact" class="btn-primary shrink-0">Parler de votre projet <ArrowUpRight class="h-4 w-4" /></NuxtLink>
      </div>
    </section>

    <CommonLightbox v-model="lightboxIndex" :items="galleryItems" />
  </div>
</template>

