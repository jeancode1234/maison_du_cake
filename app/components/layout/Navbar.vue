<script setup>
import { Menu } from 'lucide-vue-next'
import { site } from '~/data/site'

const route = useRoute()
const scrolled = ref(false)
const hidden = ref(false)
const menuOpen = ref(false)
let lastY = 0

// La barre se retire en descendant et revient dès qu’on remonte.
const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 24
  hidden.value = !menuOpen.value && y > 360 && y > lastY
  lastY = y
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(
  () => route.path,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b transition duration-500 ease-soft"
    :class="[
      hidden ? '-translate-y-full' : 'translate-y-0',
      scrolled ? 'border-blush/60 bg-cream/95 backdrop-blur-sm' : 'border-transparent bg-cream',
    ]"
  >
    <div class="wrap flex h-20 items-center justify-between gap-8 md:h-24">
      <CommonLogo />

      <nav class="hidden items-center gap-7 xl:flex" aria-label="Navigation principale">
        <NuxtLink
          v-for="item in site.navigation"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :active-class="item.to === '/' ? undefined : 'is-active'"
          exact-active-class="is-active"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-4">
        <NuxtLink to="/contact" class="btn-primary hidden !py-3 md:inline-flex">Commander</NuxtLink>
        <button
          type="button"
          class="-mr-2 p-2 text-cocoa xl:hidden"
          :aria-expanded="menuOpen"
          aria-label="Ouvrir le menu"
          @click="menuOpen = true"
        >
          <Menu class="h-6 w-6" />
        </button>
      </div>
    </div>
  </header>

  <LayoutMobileMenu :open="menuOpen" @close="menuOpen = false" />
</template>
