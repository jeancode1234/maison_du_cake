<script setup>
const isLoading = ref(true)
const nuxtApp = useNuxtApp()

const finishLoading = () => {
  window.setTimeout(() => {
    isLoading.value = false
  }, 420)
}

nuxtApp.hook('page:start', () => {
  isLoading.value = true
})
nuxtApp.hook('page:finish', finishLoading)

onMounted(() => finishLoading())
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#C5A46D" :height="1" />
    <Transition name="luxury-loader">
      <div v-if="isLoading" class="fixed inset-0 z-[100] flex items-center justify-center bg-blush text-cocoa" aria-label="Chargement de La Maison du Cake" role="status">
        <div class="loader-orbit absolute h-56 w-56 rounded-full border border-gold/45" aria-hidden="true" />
        <div class="loader-orbit loader-orbit-delayed absolute h-72 w-72 rounded-full border border-cocoa/15" aria-hidden="true" />
        <div class="relative flex flex-col items-center text-center">
          <div class="loader-mark flex h-16 w-16 items-center justify-center rounded-full border border-gold/70 text-gold">
            <span class="font-display text-3xl">L</span>
          </div>
          <p class="mt-7 font-display text-2xl tracking-[.12em] text-cocoa">LA MAISON DU CAKE</p>
          <p class="mt-2 text-[10px] uppercase tracking-[.28em] text-cocoa/60">The art of cake</p>
          <div class="mt-10 h-px w-32 overflow-hidden bg-cocoa/15">
            <span class="loader-progress block h-full w-1/2 bg-gold" />
          </div>
        </div>
      </div>
    </Transition>
    <NuxtLayout>
      <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
    </NuxtLayout>
  </div>
</template>
