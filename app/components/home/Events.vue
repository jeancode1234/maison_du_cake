<template>
  <section v-reveal class="bg-blush/35">
    <div class="wrap grid items-center gap-16 py-28 md:grid-cols-12 md:py-40">
      <div class="md:col-span-5">
        <div class="arch border border-gold/50 p-3">
          <CommonPhotoFrame
            src="/images/evenements/reception-buffet.jpg"
            alt="Buffet sucré avec pièce montée et plateaux de réception"
            ratio="aspect-[4/5]"
            arch
          />
        </div>
      </div>

      <div class="md:col-span-6 md:col-start-7">
        <CommonSectionHeading
          eyebrow="Anniversaires, mariages et réceptions"
          title="Vos plus beaux moments méritent des créations exceptionnelles."
          text="Qu’il s’agisse d’une cérémonie intime ou d’une grande réception, nous imaginons des pièces centrales et des buffets sucrés en parfaite harmonie avec votre décor."
        />
        <div class="mt-12">
          <NuxtLink to="/contact?service=evenements-prives" class="btn-primary">Imaginons votre création</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
