<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#contenu"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-white focus:px-4 focus:py-2"
    >
      Aller au contenu
    </a>
    <LayoutNavbar />
    <main id="contenu" class="flex-1 pt-[76px] md:pt-[92px]">
      <slot />
    </main>
    <LayoutFooter />
  </div>
</template>
