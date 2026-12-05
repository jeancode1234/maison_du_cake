<script setup>
defineProps({
  item: { type: Object, required: true },
})
</script>

<template>
  <NuxtLink :to="item.to" class="group block">
    <CommonPhotoFrame :src="item.image" :alt="item.alt" ratio="aspect-[4/5]" />
    <h3 class="mt-6 text-2xl transition duration-500 group-hover:text-gold">{{ item.title }}</h3>
    <p class="mt-2 text-[14px] leading-relaxed text-cocoa/65">{{ item.description }}</p>
    <span class="mt-5 inline-block border-b border-transparent pb-0.5 text-[13px] font-medium text-cocoa transition duration-500 group-hover:border-gold">
      Explorer
    </span>
  </NuxtLink>
</template>
