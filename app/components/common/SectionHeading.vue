<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <div class="max-w-2xl">
    <p v-if="eyebrow" class="eyebrow inline-flex items-center gap-3">
      <span class="h-px w-8 bg-gold" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <h2 class="mt-5 text-4xl md:text-5xl lg:text-[56px]">{{ title }}</h2>
    <p v-if="text" class="mt-6 max-w-xl text-[16px]">{{ text }}</p>
  </div>
</template>
