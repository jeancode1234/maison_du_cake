<script setup>
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps({
  items: { type: Array, default: () => [] },
  modelValue: { type: Number, default: null },
})
const emit = defineEmits(['update:modelValue'])

const closeBtn = ref(null)

const current = computed(() =>
  props.modelValue !== null && props.items[props.modelValue] ? props.items[props.modelValue] : null,
)

const close = () => emit('update:modelValue', null)
const step = (delta) => {
  const n = props.items.length
  if (!n) return
  emit('update:modelValue', (props.modelValue + delta + n) % n)
}

const onKey = (e) => {
  if (props.modelValue === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}

watch(
  () => props.modelValue,
  async (value) => {
    document.body.style.overflow = value !== null ? 'hidden' : ''
    if (value !== null) {
      await nextTick()
      closeBtn.value?.focus()
    }
  },
)

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="current"
        class="fixed inset-0 z-[70] flex flex-col bg-blush/95 text-cocoa"
        role="dialog"
        aria-modal="true"
        aria-label="Visualisation de la création"
      >
        <div class="flex items-center justify-between px-6 py-5 md:px-10">
            <p class="text-[13px] text-cocoa/55">{{ modelValue + 1 }} / {{ items.length }}</p>
          <button
            ref="closeBtn"
            type="button"
            class="p-2 text-cocoa/80 transition hover:text-cocoa"
            aria-label="Fermer"
            @click="close"
          >
            <X class="h-6 w-6" />
          </button>
        </div>

        <div class="relative flex min-h-0 flex-1 items-center justify-center px-14 md:px-28">
          <div class="h-[60vh] w-full max-w-4xl">
            <CommonPhotoFrame
              :key="current.src"
              :src="current.src"
              :alt="current.alt"
              ratio="h-full"
              fit="contain"
            />
          </div>
          <button
            type="button"
            class="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-cocoa/70 transition hover:text-cocoa md:left-6"
            aria-label="Création précédente"
            @click="step(-1)"
          >
            <ChevronLeft class="h-7 w-7" />
          </button>
          <button
            type="button"
            class="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-cocoa/70 transition hover:text-cocoa md:right-6"
            aria-label="Création suivante"
            @click="step(1)"
          >
            <ChevronRight class="h-7 w-7" />
          </button>
        </div>

        <div class="px-6 pb-8 pt-5 text-center md:px-10">
          <p class="font-display text-2xl">{{ current.name }}</p>
          <p class="mt-1 text-[14px] text-cocoa/60">{{ current.description }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
