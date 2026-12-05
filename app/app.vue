<template>
  <div>
    <NuxtLoadingIndicator color="#C5A46D" :height="1" />
    <NuxtLayout>
      <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
    </NuxtLayout>
  </div>
</template>
