<template>
  <section class="wrap grid items-center gap-16 pb-28 pt-10 md:grid-cols-12 md:pb-40 md:pt-16 lg:pt-24">
    <div class="md:col-span-6">
      <p class="eyebrow rise">Maison de pâtisserie contemporaine</p>
      <h1 class="rise text-[46px] sm:text-6xl lg:text-[88px] lg:leading-[0.98]">
        La douceur prend forme, l’émotion devient gâteau.
      </h1>
      <p class="rise rise-2 mt-8 max-w-md text-[17px] leading-[1.7]">
        Des créations pâtissières raffinées pour sublimer vos plus beaux moments.
      </p>
      <div class="rise rise-3 mt-10 flex flex-wrap gap-4">
        <NuxtLink to="/creations" class="btn-ghost">Découvrir nos créations</NuxtLink>
        <NuxtLink to="/contact" class="btn-primary">Commander maintenant</NuxtLink>
      </div>
    </div>

    <div class="unveil hero-float relative md:col-span-5 md:col-start-8 lg:col-span-5">
      <div class="arch absolute -inset-5 border border-gold/50" aria-hidden="true" />
      <div class="relative">
        <CommonPhotoFrame
          src="/images/hero/gateau-hero.jpg"
          alt="Gâteau sculptural à étages orné de pétales rose poudré et de feuille d’or"
          ratio="aspect-[3/4]"
          arch
          eager
        />
      </div>
      <div class="absolute -bottom-7 -left-8 hidden rounded-full border border-gold/50 bg-white px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-cocoa/65 shadow-sm sm:block">
        Fait avec intention
      </div>
    </div>
  </section>
</template>
