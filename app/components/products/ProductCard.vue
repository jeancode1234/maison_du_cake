<script setup>
import { categories } from '~/data/products'
import { computed } from 'vue'

const props = defineProps({
  product: { type: Object, required: true },
  to: { type: String, default: '' },
  showOrder: { type: Boolean, default: false },
})
const emit = defineEmits(['open'])

const categoryLabel = computed(
  () => categories.find((c) => c.id === props.product.category)?.label || '',
)
</script>

<template>
  <article class="group flex flex-col">
    <CommonPhotoFrame :src="product.image" :alt="product.alt" ratio="aspect-[4/5]" />

    <p class="mt-6 text-[12px] text-cocoa/55">{{ categoryLabel }}</p>
    <h3 class="mt-2 text-[28px] leading-tight transition duration-500 group-hover:text-gold">{{ product.name }}</h3>
    <p class="mt-3 text-[14px] leading-relaxed text-cocoa/70">{{ product.description }}</p>

    <div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
      <NuxtLink v-if="to" :to="to" class="text-link">Découvrir</NuxtLink>
      <button v-else type="button" class="text-link" @click="emit('open')">Découvrir</button>
      <CommonWhatsappButton
        v-if="showOrder"
        variant="link"
        label="Commander"
        :message="`Bonjour, je souhaite commander : ${product.name}.`"
      />
    </div>
  </article>
</template>
