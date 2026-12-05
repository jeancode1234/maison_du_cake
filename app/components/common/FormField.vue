<script setup>
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  optional: { type: Boolean, default: false },
})
</script>

<template>
  <div>
    <label :for="id" class="block text-[13px] text-cocoa/70">
      {{ label }}
      <span v-if="optional" class="text-cocoa/40">(facultatif)</span>
    </label>
    <div class="mt-1">
      <slot />
    </div>
    <p v-if="error" :id="`${id}-error`" class="mt-2 text-[13px] text-[#9e3d4b]" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="`${id}-hint`" class="mt-2 text-[12px] text-cocoa/50">
      {{ hint }}
    </p>
  </div>
</template>
