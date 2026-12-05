<script setup>
import { services } from '~/data/services'

const route = useRoute()
const { build } = useWhatsApp()

const today = new Date().toISOString().slice(0, 10)
const prestations = [...services.map((s) => s.title), 'Autre demande']

const initialPrestation = () => {
  const found = services.find((s) => s.id === route.query.service)
  return found ? found.title : ''
}

const emptyForm = () => ({
  nom: '',
  telephone: '',
  email: '',
  prestation: initialPrestation(),
  date: '',
  personnes: '',
  budget: '',
  besoin: '',
})

const form = reactive(emptyForm())
const errors = reactive({})
const sent = ref(false)
const message = ref('')

const rules = {
  nom: (v) => v.trim().length >= 2 || 'Indiquez votre nom et prénom.',
  telephone: (v) =>
    /^\+?[0-9\s().-]{8,20}$/.test(v.trim()) || 'Indiquez un numéro valide, avec l’indicatif si nécessaire.',
  email: (v) =>
    !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Cette adresse e-mail semble incomplète.',
  prestation: (v) => Boolean(v) || 'Choisissez un type de prestation.',
  date: (v) => !v || v >= today || 'Choisissez une date à venir.',
  personnes: (v) =>
    !v ||
    (Number.isInteger(Number(v)) && Number(v) > 0 && Number(v) <= 5000) ||
    'Indiquez un nombre de personnes valide.',
  besoin: (v) => v.trim().length >= 15 || 'Décrivez votre projet en quelques lignes (15 caractères minimum).',
}

const validate = () => {
  let firstInvalid = null
  for (const key of Object.keys(rules)) {
    const result = rules[key](form[key] ?? '')
    errors[key] = result === true ? '' : result
    if (errors[key] && !firstInvalid) firstInvalid = key
  }
  return firstInvalid
}

const buildMessage = () =>
  [
    'Bonjour La Maison du Cake, je souhaite faire une demande.',
    '',
    `Nom : ${form.nom.trim()}`,
    `Téléphone : ${form.telephone.trim()}`,
    form.email.trim() && `E-mail : ${form.email.trim()}`,
    `Prestation : ${form.prestation}`,
    form.date && `Date souhaitée : ${form.date}`,
    form.personnes && `Nombre de personnes : ${form.personnes}`,
    form.budget.trim() && `Budget indicatif : ${form.budget.trim()}`,
    '',
    `Description du besoin : ${form.besoin.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

const onSubmit = async () => {
  const first = validate()
  if (first) {
    await nextTick()
    document.getElementById(`order-${first}`)?.focus()
    return
  }
  message.value = buildMessage()
  window.open(build(message.value), '_blank', 'noopener')
  sent.value = true
}

const reset = () => {
  Object.assign(form, emptyForm())
  Object.keys(errors).forEach((k) => (errors[k] = ''))
  sent.value = false
}
</script>

<template>
  <div>
    <div v-if="sent" class="border-t border-gold pt-10" role="status">
      <p class="font-display text-4xl">Votre demande est prête.</p>
      <p class="mt-4 max-w-md">
        Le message s’est ouvert dans WhatsApp. Envoyez-le pour finaliser votre demande. Si la fenêtre ne s’est pas ouverte, utilisez le bouton ci-dessous.
      </p>
      <div class="mt-8 flex flex-wrap gap-4">
        <a :href="build(message)" target="_blank" rel="noopener" class="btn-primary">Ouvrir WhatsApp</a>
        <button type="button" class="btn-ghost" @click="reset">Nouvelle demande</button>
      </div>
    </div>

    <form v-else novalidate class="grid gap-x-10 gap-y-9 sm:grid-cols-2" @submit.prevent="onSubmit">
      <CommonFormField id="order-nom" label="Nom et prénom" :error="errors.nom" class="sm:col-span-1">
        <input
          id="order-nom"
          v-model="form.nom"
          type="text"
          autocomplete="name"
          class="field"
          :aria-invalid="Boolean(errors.nom)"
          :aria-describedby="errors.nom ? 'order-nom-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField
        id="order-telephone"
        label="Téléphone"
        :error="errors.telephone"
        hint="Avec l’indicatif, pour être joignable sur WhatsApp."
      >
        <input
          id="order-telephone"
          v-model="form.telephone"
          type="tel"
          autocomplete="tel"
          class="field"
          :aria-invalid="Boolean(errors.telephone)"
          :aria-describedby="errors.telephone ? 'order-telephone-error' : 'order-telephone-hint'"
        />
      </CommonFormField>

      <CommonFormField id="order-email" label="Adresse e-mail" :error="errors.email" optional>
        <input
          id="order-email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          class="field"
          :aria-invalid="Boolean(errors.email)"
          :aria-describedby="errors.email ? 'order-email-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField id="order-prestation" label="Type de prestation" :error="errors.prestation">
        <select
          id="order-prestation"
          v-model="form.prestation"
          class="field appearance-none"
          :aria-invalid="Boolean(errors.prestation)"
          :aria-describedby="errors.prestation ? 'order-prestation-error' : undefined"
        >
          <option value="" disabled>Choisir une prestation</option>
          <option v-for="p in prestations" :key="p" :value="p">{{ p }}</option>
        </select>
      </CommonFormField>

      <CommonFormField id="order-date" label="Date souhaitée" :error="errors.date" optional>
        <input
          id="order-date"
          v-model="form.date"
          type="date"
          :min="today"
          class="field"
          :aria-invalid="Boolean(errors.date)"
          :aria-describedby="errors.date ? 'order-date-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField id="order-personnes" label="Nombre de personnes" :error="errors.personnes" optional>
        <input
          id="order-personnes"
          v-model="form.personnes"
          type="number"
          inputmode="numeric"
          min="1"
          class="field"
          :aria-invalid="Boolean(errors.personnes)"
          :aria-describedby="errors.personnes ? 'order-personnes-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField id="order-budget" label="Budget indicatif" optional>
        <input
          id="order-budget"
          v-model="form.budget"
          type="text"
          class="field"
          placeholder="Une fourchette, si vous en avez une"
        />
      </CommonFormField>

      <CommonFormField id="order-besoin" label="Description du besoin" :error="errors.besoin" class="sm:col-span-2">
        <textarea
          id="order-besoin"
          v-model="form.besoin"
          rows="4"
          class="field resize-y"
          placeholder="Occasion, style, saveurs, thème, nombre de parts…"
          :aria-invalid="Boolean(errors.besoin)"
          :aria-describedby="errors.besoin ? 'order-besoin-error' : undefined"
        />
      </CommonFormField>

      <div class="sm:col-span-2 flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" class="btn-primary">Préparer mon message WhatsApp</button>
        <p class="text-[13px] text-cocoa/55">Aucun paiement n’est demandé ici : votre demande est envoyée par WhatsApp.</p>
      </div>
    </form>
  </div>
</template>
