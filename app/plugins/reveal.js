export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    // La directive doit exister pendant le SSR, mais l'observation ne démarre
    // qu'après le montage dans le navigateur.
    getSSRProps() {
      return {}
    },
    mounted(el, binding) {
      el.classList.add('reveal-on-scroll')
      if (binding.value?.delay) {
        el.style.setProperty('--reveal-delay', `${binding.value.delay}ms`)
      }

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el)
        }
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })

      observer.observe(el)
      el.__revealObserver = observer
    },
    unmounted(el) {
      el.__revealObserver?.disconnect()
    },
  })
})
