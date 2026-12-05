<script setup>
import { MessageCircle } from 'lucide-vue-next'

const props = defineProps({
  message: { type: String, default: '' },
  label: { type: String, default: 'Commander sur WhatsApp' },
  variant: { type: String, default: 'ghost' }, // ghost | primary | link
})

const { build } = useWhatsApp()
const href = computed(() => build(props.message))
const classes = computed(() => ({
  ghost: 'btn-ghost',
  primary: 'btn-primary',
  link: 'text-link',
})[props.variant] || 'btn-ghost')
</script>

<template>
  <a :href="href" target="_blank" rel="noopener" :class="classes">
    <MessageCircle class="h-4 w-4" aria-hidden="true" />
    {{ label }}
  </a>
</template>
