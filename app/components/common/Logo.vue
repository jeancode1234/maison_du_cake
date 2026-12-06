<template>
  <NuxtLink
    to="/"
    class="group inline-flex items-center gap-3"
    :class="inverse ? 'text-cream' : 'text-cocoa'"
    aria-label="La Maison du Cake, retour à l’accueil"
  >
    <svg viewBox="0 0 40 40" class="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="19" stroke="#C9A66B" stroke-width="1" />
      <path d="M12 26.5h16M13.5 22.5h13M15.5 18.5h9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
      <path d="M20 18.5v-3" stroke="#C9A66B" stroke-width="1.2" stroke-linecap="round" />
      <circle cx="20" cy="13.5" r="1" fill="#C9A66B" />
    </svg>
    <span class="leading-none">
      <span class="block font-display text-[19px] font-medium tracking-[0.12em]">LA MAISON DU CAKE</span>
      <span class="mt-1 block font-sans text-[10px] tracking-[0.02em] opacity-60">The art of cake</span>
    </span>
  </NuxtLink>
</template>

<script setup>
defineProps({
  inverse: { type: Boolean, default: false },
})
</script>
