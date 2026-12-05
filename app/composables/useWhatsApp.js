// Génère les liens WhatsApp (commandes et demandes d’information).
// Sans numéro configuré, le lien ouvre le sélecteur de contacts WhatsApp avec le message prérempli.

export const useWhatsApp = () => {
  const number = useRuntimeConfig().public.whatsappNumber

  const build = (message = '') => {
    const base = number ? `https://wa.me/${number}` : 'https://wa.me/'
    return message ? `${base}?text=${encodeURIComponent(message)}` : base
  }

  return { build, configured: Boolean(number) }
}
