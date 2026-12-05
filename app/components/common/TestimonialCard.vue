<script setup>
defineProps({
  quote: { type: String, required: true },
  author: { type: String, required: true },
  occasion: { type: String, default: '' },
})
</script>

<template>
  <figure class="border-t border-cocoa/15 pt-8">
    <blockquote class="font-display text-[25px] italic leading-snug text-cocoa">
      « {{ quote }} »
    </blockquote>
    <figcaption class="mt-6 flex items-baseline justify-between gap-4 text-[13px]">
      <span class="font-medium text-cocoa">{{ author }}</span>
      <span class="text-cocoa/55">{{ occasion }}</span>
    </figcaption>
  </figure>
</template>
