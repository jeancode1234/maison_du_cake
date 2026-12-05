<script setup>
defineProps({
  modelValue: { type: String, required: true },
  categories: { type: Array, required: true },
})
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex flex-wrap gap-x-8 gap-y-4 border-b border-cocoa/10 pb-5" role="group" aria-label="Filtrer par catégorie">
    <button
      v-for="c in categories"
      :key="c.id"
      type="button"
      :aria-pressed="modelValue === c.id"
      class="relative pb-1 text-[15px] transition duration-500"
      :class="modelValue === c.id ? 'text-cocoa' : 'text-cocoa/50 hover:text-cocoa'"
      @click="emit('update:modelValue', c.id)"
    >
      {{ c.label }}
      <span
        class="absolute inset-x-0 -bottom-px h-px origin-left bg-gold transition-transform duration-500 ease-soft"
        :class="modelValue === c.id ? 'scale-x-100' : 'scale-x-0'"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
