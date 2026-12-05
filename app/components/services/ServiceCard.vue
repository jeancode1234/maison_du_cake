<script setup>
const props = defineProps({
  service: { type: Object, required: true },
  reverse: { type: Boolean, default: false },
})

const orderMessage = computed(
  () => `Bonjour, je souhaite un devis pour : ${props.service.title}.`,
)
</script>

<template>
  <article class="grid items-center gap-12 md:grid-cols-12">
    <div :class="reverse ? 'md:col-span-6 md:col-start-7 md:row-start-1' : 'md:col-span-6 md:col-start-1'">
      <CommonPhotoFrame :src="service.image" :alt="service.alt" ratio="aspect-[5/4]" />
    </div>

    <div :class="reverse ? 'md:col-span-5 md:col-start-1 md:row-start-1' : 'md:col-span-5 md:col-start-8'">
      <p class="eyebrow">Service sur mesure</p>
      <h2 class="mt-4 text-4xl md:text-5xl">{{ service.title }}</h2>
      <p class="mt-6 text-[16px] leading-relaxed">{{ service.description }}</p>

      <ul class="mt-10 divide-y divide-cocoa/10 border-y border-cocoa/10">
        <li v-for="item in service.items" :key="item" class="py-3.5 text-[14px] text-cocoa/80">
          {{ item }}
        </li>
      </ul>

      <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
        <NuxtLink :to="`/contact?service=${service.id}`" class="btn-primary">Demander un devis</NuxtLink>
        <CommonWhatsappButton :message="orderMessage" label="Écrire sur WhatsApp" variant="link" />
      </div>
    </div>
  </article>
</template>
