<script setup>
defineProps({
  items: { type: Array, default: () => [] },
})
const emit = defineEmits(['open'])
</script>

<template>
  <div class="columns-1 gap-5 sm:columns-2 lg:columns-3">
    <button
      v-for="(item, i) in items"
      :key="item.id"
      type="button"
      class="group mb-5 block w-full break-inside-avoid text-left"
      :aria-label="`Agrandir : ${item.name}`"
      @click="emit('open', i)"
    >
      <CommonPhotoFrame :src="item.image" :alt="item.alt" :ratio="item.ratio" />
    </button>
  </div>
</template>
