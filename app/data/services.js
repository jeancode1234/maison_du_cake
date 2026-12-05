// Prestations présentées sur la page Nos services.
// Les `id` correspondent aux paramètres ?service=... utilisés par le formulaire de commande.

export const services = [
  {
    id: 'evenements-prives',
    title: 'Événements privés',
    description:
      'Anniversaires, mariages, cérémonies et célébrations particulières : une pièce pensée pour votre histoire.',
    items: ['Anniversaires', 'Mariages', 'Cérémonies', 'Célébrations particulières'],
    image: '/images/services/evenements-prives.jpg',
    alt: 'Gâteau d’anniversaire élégant sur un plateau en marbre',
  },
  {
    id: 'evenements-professionnels',
    title: 'Événements professionnels',
    description:
      'Cocktails, réceptions et buffets pour vos invités : des pièces sucrées et des plateaux gourmands à la hauteur de l’événement.',
    items: ['Cocktails', 'Réceptions', 'Buffets', 'Plateaux gourmands'],
    image: '/images/services/evenements-professionnels.jpg',
    alt: 'Buffet sucré et plateaux de réception',
  },
  {
    id: 'creations-personnalisees',
    title: 'Créations personnalisées',
    description:
      'Des gâteaux conçus à partir de vos envies, de votre palette et de votre thème, avec les décorations de votre choix.',
    items: ['Gâteaux sur mesure', 'Décorations spécifiques', 'Créations selon vos envies'],
    image: '/images/services/creations-personnalisees.jpg',
    alt: 'Gâteau sur mesure décoré de fleurs et de feuille d’or',
  },
  {
    id: 'prestations-gourmandes',
    title: 'Prestations gourmandes',
    description:
      'Pâtisseries, cupcakes, muffins et assortiments pour les gourmands, à offrir ou à partager.',
    items: ['Pâtisseries', 'Cupcakes', 'Muffins', 'Assortiments'],
    image: '/images/services/prestations-gourmandes.jpg',
    alt: 'Assortiment de pâtisseries et de cupcakes',
  },
]
