<script setup>
const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, required: true },
  ratio: { type: String, default: 'aspect-[4/5]' },
  arch: { type: Boolean, default: false },
  fit: { type: String, default: 'cover' },
  eager: { type: Boolean, default: false },
})

const editorialImages = {
  'gateau-hero.jpg': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=88',
  'gateaux-personnalises.jpg': 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=1000&q=88',
  'patisseries.jpg': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=88',
  'wedding-cakes.jpg': 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=88',
  'petites-gourmandises.jpg': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=88',
  'anniversaire.jpg': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=88',
  'cupcakes.jpg': 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=88',
  'evenements.jpg': 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1000&q=88',
  'formation.jpg': 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=88',
  'eclat-framboise-rose.jpg': 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=88',
  'couronne-praline.jpg': 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1000&q=88',
  'piece-montee-jardin.jpg': 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=88',
  'gateau-figues-vanille.jpg': 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=88',
  'gateau-rose-personnalise.jpg': 'https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=1000&q=88',
  'cupcakes-gastronomiques.jpg': 'https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=1000&q=88',
  'macarons-assortiment.jpg': 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1000&q=88',
  'evenements-prives.jpg': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=88',
  'evenements-professionnels.jpg': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=88',
  'creations-personnalisees.jpg': 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1200&q=88',
  'prestations-gourmandes.jpg': 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1200&q=88',
  'atelier.jpg': 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=88',
  'artisan-feuille-or.jpg': 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=1200&q=88',
  'reception-buffet.jpg': 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1200&q=88',
  'g1.jpg': 'https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=1000&q=88',
  'g2.jpg': 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=88',
  'g3.jpg': 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1000&q=88',
  'g4.jpg': 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=88',
  'g5.jpg': 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=88',
  'g6.jpg': 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&w=1000&q=88',
  'g7.jpg': 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=1000&q=88',
  'g8.jpg': 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=88',
}

const resolvedSrc = computed(() => editorialImages[props.src.split('/').pop()] || props.src)

// Si la photo n’est pas encore déposée, on affiche un cadre sobre avec sa description.
const failed = ref(false)
watch(() => props.src, () => {
  failed.value = false
})
</script>

<template>
  <div
    :class="[
      'group relative w-full overflow-hidden bg-blush/40',
      ratio,
      arch ? 'arch' : 'rounded-[10px]',
      'image-sheen',
    ]"
  >
    <img
      v-if="src && !failed"
      :src="resolvedSrc"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      :class="[
        'h-full w-full transition duration-[1600ms] ease-soft group-hover:scale-[1.035]',
        fit === 'contain' ? 'object-contain' : 'object-cover',
      ]"
      @error="failed = true"
    />
    <span
      v-else
      class="absolute inset-0 flex items-center justify-center p-8 text-center font-display text-lg italic leading-snug text-cocoa/45"
    >
      {{ alt }}
    </span>
  </div>
</template>
