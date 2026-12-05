// Informations générales du site.
// Les champs laissés vides ne sont pas affichés (ou affichés « À renseigner »).
// Ne pas inventer de coordonnées : compléter uniquement avec les informations validées.

export const site = {
  name: 'La Maison du Cake',
  signature: 'Des créations délicates, des moments inoubliables.',
  description:
    'Pâtisserie artisanale contemporaine : gâteaux personnalisés, wedding cakes, cupcakes, événements et formation en pâtisserie.',

  contact: {
    phone: '',
    email: '',
    address: '',
  },

  // Exemple : [{ days: 'Lundi – Samedi', time: '9h – 18h' }]
  hours: [],

  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  navigation: [
    { label: 'Accueil', to: '/' },
    { label: 'Nos créations', to: '/creations' },
    { label: 'Nos services', to: '/services' },
    { label: 'À propos', to: '/a-propos' },
    { label: 'Galerie', to: '/galerie' },
    { label: 'Formation', to: '/formation' },
    { label: 'Contact', to: '/contact' },
  ],

  about: {
    intro:
      'Une maison de pâtisserie contemporaine, pensée autour de l’émotion, du détail et du goût juste.',
    sections: [
      {
        title: 'Notre histoire',
        paragraphs: [
          '[Votre histoire à rédiger avec la maison : origine du projet, parcours, moments clés. Ce texte n’est pas inventé volontairement.]',
        ],
      },
      {
        title: 'Notre passion pour la pâtisserie',
        paragraphs: [
          'La pâtisserie commence par le goût et se prolonge dans le regard. Chaque pièce demande du temps, de la précision et une attention constante aux équilibres.',
        ],
      },
      {
        title: 'Notre savoir-faire',
        paragraphs: [
          'De la conception au dressage, chaque étape suit la même exigence : des matières premières choisies, des techniques maîtrisées et des finitions soignées.',
        ],
      },
      {
        title: 'Notre philosophie',
        paragraphs: [
          'Une création réussie doit être belle, mais aussi juste en bouche. Nous privilégions l’élégance sobre, la lisibilité des saveurs et la personnalisation de chaque demande.',
        ],
      },
    ],
    values: [
      { title: 'Créativité', text: 'Des idées pensées pour chaque occasion, sans effet superflu.' },
      { title: 'Soin du détail', text: 'Des textures, des finitions et des proportions maîtrisées.' },
      { title: 'Personnalisation', text: 'Une écoute attentive pour traduire vos envies en pièce unique.' },
      { title: 'Chaleur', text: 'Un accompagnement humain, de la première esquisse à la livraison.' },
    ],
    commitments: [
      '[Engagement à préciser avec la maison : origine des produits, fabrication sur commande, délais annoncés.]',
    ],
  },
}
