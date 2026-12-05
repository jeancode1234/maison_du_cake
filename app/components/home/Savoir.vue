<script setup>
const points = [
  { title: 'Créativité et personnalisation', text: 'Une esthétique pensée pour votre événement, des saveurs choisies avec soin.' },
  { title: 'Soin apporté aux détails', text: 'Finitions délicates, textures maîtrisées et lignes épurées.' },
  { title: 'Qualité des réalisations', text: 'Une sélection exigeante de matières premières et de produits frais.' },
  { title: 'Accompagnement dédié', text: 'Des conseils personnalisés, de la première esquisse à la livraison.' },
]
</script>

<template>
  <section v-reveal class="wrap grid items-center gap-16 py-28 md:grid-cols-12 md:py-40">
    <div class="md:col-span-6">
      <CommonPhotoFrame
        src="/images/savoir/artisan-feuille-or.jpg"
        alt="Artisan pâtissier déposant une feuille d’or sur un entremets"
        ratio="aspect-[4/5]"
      />
    </div>

    <div class="md:col-span-5 md:col-start-8">
      <CommonSectionHeading
        eyebrow="Notre savoir-faire"
        title="L’art du geste précis et de l’attention sur mesure."
        text="Chaque création naît d’un dialogue attentif avec vous. Nous unissons la créativité contemporaine à la rigueur pâtissière pour concevoir des pièces aussi équilibrées en bouche qu’harmonieuses au regard."
      />

      <dl class="mt-14 grid gap-x-10 gap-y-10 border-t border-cocoa/10 pt-10 sm:grid-cols-2">
        <div v-for="point in points" :key="point.title">
          <dt class="font-display text-2xl">{{ point.title }}</dt>
          <dd class="mt-2 text-[14px] leading-relaxed text-cocoa/70">{{ point.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>
