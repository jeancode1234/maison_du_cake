<script setup>
import { formations } from '~/data/formations'

const route = useRoute()
const { build } = useWhatsApp()

const options = [...formations.map((f) => f.title), 'Je ne sais pas encore']

const initialFormation = () => {
  const found = formations.find((f) => f.id === route.query.formation)
  return found ? found.title : ''
}

const emptyForm = () => ({
  nom: '',
  telephone: '',
  email: '',
  formation: initialFormation(),
  message: '',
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
  formation: (v) => Boolean(v) || 'Choisissez une formation.',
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

const onSubmit = async () => {
  const first = validate()
  if (first) {
    await nextTick()
    document.getElementById(`info-${first}`)?.focus()
    return
  }
  message.value = [
    'Bonjour La Maison du Cake, je souhaite des informations sur une formation.',
    '',
    `Nom : ${form.nom.trim()}`,
    `Téléphone : ${form.telephone.trim()}`,
    form.email.trim() && `E-mail : ${form.email.trim()}`,
    `Formation : ${form.formation}`,
    form.message.trim() && `Message : ${form.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')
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
      <p class="font-display text-4xl">Merci pour votre demande.</p>
      <p class="mt-4 max-w-md">
        Le message s’est ouvert dans WhatsApp. Envoyez-le pour recevoir les informations sur la formation.
      </p>
      <div class="mt-8 flex flex-wrap gap-4">
        <a :href="build(message)" target="_blank" rel="noopener" class="btn-primary">Ouvrir WhatsApp</a>
        <button type="button" class="btn-ghost" @click="reset">Nouvelle demande</button>
      </div>
    </div>

    <form v-else novalidate class="grid gap-x-10 gap-y-9 sm:grid-cols-2" @submit.prevent="onSubmit">
      <CommonFormField id="info-nom" label="Nom et prénom" :error="errors.nom">
        <input
          id="info-nom"
          v-model="form.nom"
          type="text"
          autocomplete="name"
          class="field"
          :aria-invalid="Boolean(errors.nom)"
          :aria-describedby="errors.nom ? 'info-nom-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField id="info-telephone" label="Téléphone" :error="errors.telephone">
        <input
          id="info-telephone"
          v-model="form.telephone"
          type="tel"
          autocomplete="tel"
          class="field"
          :aria-invalid="Boolean(errors.telephone)"
          :aria-describedby="errors.telephone ? 'info-telephone-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField id="info-email" label="Adresse e-mail" :error="errors.email" optional>
        <input
          id="info-email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          class="field"
          :aria-invalid="Boolean(errors.email)"
          :aria-describedby="errors.email ? 'info-email-error' : undefined"
        />
      </CommonFormField>

      <CommonFormField id="info-formation" label="Formation" :error="errors.formation">
        <select
          id="info-formation"
          v-model="form.formation"
          class="field appearance-none"
          :aria-invalid="Boolean(errors.formation)"
          :aria-describedby="errors.formation ? 'info-formation-error' : undefined"
        >
          <option value="" disabled>Choisir une formation</option>
          <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
        </select>
      </CommonFormField>

      <CommonFormField id="info-message" label="Votre message" optional class="sm:col-span-2">
        <textarea
          id="info-message"
          v-model="form.message"
          rows="3"
          class="field resize-y"
          placeholder="Votre niveau, vos disponibilités, vos questions…"
        />
      </CommonFormField>

      <div class="sm:col-span-2 flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" class="btn-primary">Demander des informations</button>
        <p class="text-[13px] text-cocoa/55">Votre demande est envoyée par WhatsApp.</p>
      </div>
    </form>
  </div>
</template>
