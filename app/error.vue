<script setup>
const props = defineProps({ error: Object })
const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center px-6 text-center">
    <CommonLogo class="mb-16" />
    <p class="font-display text-7xl text-cocoa">{{ props.error?.statusCode || 404 }}</p>
    <h1 class="mt-4 text-3xl">Cette page n’existe pas.</h1>
    <p class="mt-4 max-w-md">Le lien est peut-être ancien. Revenez à l’accueil pour découvrir nos créations.</p>
    <button type="button" class="btn-primary mt-10" @click="goHome">Retour à l’accueil</button>
  </div>
</template>
