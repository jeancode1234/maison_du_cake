<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#contenu"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-white focus:px-4 focus:py-2"
    >
      Aller au contenu
    </a>
    <LayoutNavbar />
    <main id="contenu" class="flex-1 pt-[76px] md:pt-[92px]">
      <slot />
    </main>
    <Transition name="scroll-top">
      <button
        v-if="showScrollTop"
        type="button"
        class="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/95 px-4 py-3 text-[11px] font-medium uppercase tracking-[.12em] text-cocoa shadow-[0_12px_30px_rgba(73,54,58,.14)] backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-gold hover:text-gold"
        aria-label="Retourner en haut de la page"
        @click="scrollTop"
      >
        <ArrowUp class="h-4 w-4" />
        <span class="hidden sm:inline">Retour en haut</span>
      </button>
    </Transition>
    <LayoutFooter />
  </div>
</template>

<script setup>
import { ArrowUp } from 'lucide-vue-next'

const showScrollTop = ref(false)

const onScroll = () => {
  showScrollTop.value = window.scrollY > 520
}

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
