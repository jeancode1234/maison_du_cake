<script setup>
import { formations, formationNotice, sessions } from '~/data/formations'
import { site } from '~/data/site'

useSeoMeta({
  title: 'Formation en pâtisserie',
  description:
    'Formations en pâtisserie et cake design : techniques, niveaux, objectifs et prochaines sessions à La Maison du Cake.',
  ogTitle: 'Formation · La Maison du Cake',
})
</script>

<template>
  <div>
    <section class="wrap grid items-end gap-12 pb-20 pt-16 md:grid-cols-12 md:pt-24">
      <div class="max-w-2xl md:col-span-7">
        <p class="eyebrow">Transmettre le geste</p>
        <h1 class="text-[56px] md:text-7xl">Formation en pâtisserie</h1>
        <p class="mt-6 max-w-xl text-[17px]">
          Des ateliers pour apprendre les gestes justes, de la préparation à la finition.
        </p>
        <p class="mt-6 text-[13px] text-cocoa/55">{{ formationNotice }}</p>
      </div>
      <div class="md:col-span-4 md:col-start-9">
        <CommonPhotoFrame
          src="/images/univers/formation.jpg"
          alt="Atelier de formation en pâtisserie et cake design"
          ratio="aspect-[4/3]"
        />
      </div>
    </section>

    <section class="wrap space-y-24 pb-28 md:space-y-32 md:pb-36">
      <article
        v-for="formation in formations"
        :key="formation.id"
        class="grid gap-10 border-t border-cocoa/10 pt-12 md:grid-cols-12"
      >
        <div class="md:col-span-5">
          <h2 class="text-3xl md:text-4xl">{{ formation.title }}</h2>
          <dl class="mt-6 space-y-1 text-[14px] text-cocoa/65">
            <div class="flex gap-2"><dt>Niveau :</dt><dd>{{ formation.level }}</dd></div>
            <div class="flex gap-2"><dt>Durée :</dt><dd>{{ formation.duration }}</dd></div>
          </dl>
          <p class="mt-6 text-[16px] leading-relaxed">{{ formation.description }}</p>
        </div>

        <div class="grid gap-10 sm:grid-cols-2 md:col-span-6 md:col-start-7">
          <div>
            <h3 class="font-display text-xl">Techniques enseignées</h3>
            <ul class="mt-4 space-y-2 text-[14px] text-cocoa/75">
              <li v-for="t in formation.techniques" :key="t">{{ t }}</li>
            </ul>
          </div>
          <div>
            <h3 class="font-display text-xl">Objectifs pédagogiques</h3>
            <ul class="mt-4 space-y-2 text-[14px] text-cocoa/75">
              <li v-for="o in formation.objectives" :key="o">{{ o }}</li>
            </ul>
          </div>
        </div>
      </article>
    </section>

    <section class="bg-cream">
      <div class="wrap py-24 md:py-32">
        <h2 class="text-3xl md:text-4xl">Prochaines sessions</h2>
        <ul v-if="sessions.length" class="mt-10 divide-y divide-cocoa/10 border-y border-cocoa/10">
          <li v-for="(s, i) in sessions" :key="i" class="flex flex-wrap justify-between gap-4 py-5 text-[15px]">
            <span class="font-medium">{{ formations.find((f) => f.id === s.formation)?.title }}</span>
            <span class="text-cocoa/65">{{ s.date || 'Date à confirmer' }}<template v-if="s.places"> · {{ s.places }} places</template></span>
          </li>
        </ul>
        <p v-else class="mt-6 max-w-xl text-[16px]">
          Les prochaines dates seront publiées ici. Écrivez-nous pour être informé dès l’ouverture des inscriptions.
        </p>
      </div>
    </section>

    <section class="wrap grid gap-16 py-28 md:grid-cols-12 md:py-36">
      <div class="md:col-span-4">
        <h2 class="text-4xl md:text-5xl">Demander des informations</h2>
        <p class="mt-6 text-[16px]">
          Indiquez la formation qui vous intéresse. Nous revenons vers vous avec les modalités d’inscription.
        </p>
        <div class="mt-10">
          <CommonWhatsappButton
            label="Écrire sur WhatsApp"
            variant="link"
            :message="'Bonjour, je souhaite des informations sur vos formations en pâtisserie.'"
          />
        </div>
      </div>
      <div class="md:col-span-7 md:col-start-6">
        <ContactInfoForm />
      </div>
    </section>
  </div>
</template>
