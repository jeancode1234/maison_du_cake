<script setup>
import { X } from 'lucide-vue-next'
import { site } from '~/data/site'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])

const onKey = (e) => {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  (value) => {
    document.body.style.overflow = value ? 'hidden' : ''
    if (value) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-[60] flex flex-col bg-cream"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div class="wrap flex h-20 items-center justify-between">
          <CommonLogo />
          <button
            type="button"
            class="-mr-2 p-2 text-cocoa"
            aria-label="Fermer le menu"
            @click="emit('close')"
          >
            <X class="h-6 w-6" />
          </button>
        </div>

        <nav class="wrap flex flex-1 flex-col justify-center gap-1" aria-label="Navigation mobile">
          <NuxtLink
            v-for="(item, i) in site.navigation"
            :key="item.to"
            :to="item.to"
            class="rise py-1.5 font-display text-4xl text-cocoa"
            :style="{ animationDelay: `${i * 0.04}s` }"
            @click="emit('close')"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="wrap pb-10 pt-6">
          <NuxtLink to="/contact" class="btn-primary w-full" @click="emit('close')">Commander</NuxtLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
