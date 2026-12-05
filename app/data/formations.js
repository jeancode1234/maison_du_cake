// Formations présentées sur la page Formation.
// Durées, dates et tarifs sont indicatifs : à compléter ou modifier ici.

export const formationNotice =
  'Durées, dates et tarifs sont indicatifs. Ils seront précisés avant chaque session.'

export const formations = [
  {
    id: 'initiation',
    title: 'Initiation à la pâtisserie',
    level: 'Débutant',
    duration: 'À confirmer',
    description: 'Les bases de la pâtisserie : pâtes, crèmes, cuissons et dressage.',
    techniques: ['Pâte sablée et pâte brisée', 'Crème pâtissière et crème mousseline', 'Montage et cuisson des biscuits'],
    objectives: ['Maîtriser les gestes fondamentaux', 'Comprendre le rôle des matières premières'],
  },
  {
    id: 'cake-design',
    title: 'Cake design',
    level: 'Intermédiaire',
    duration: 'À confirmer',
    description: 'Concevoir et décorer un gâteau avec précision, de la crème au décor final.',
    techniques: ['Pâte à sucre et pâte à modeler', 'Nappage et lissage', 'Décors floraux en pâte à sucre'],
    objectives: ['Décorer un gâteau avec méthode', 'Préparer un plan de décor'],
  },
  {
    id: 'wedding-cake',
    title: 'Pièces montées et wedding cakes',
    level: 'Avancé',
    duration: 'À confirmer',
    description: 'Structurer une pièce à plusieurs étages et la finir pour un événement.',
    techniques: ['Structuration des étages', 'Finitions florales', 'Transport et installation'],
    objectives: ['Concevoir une pièce à plusieurs étages', 'Planifier une réalisation événementielle'],
  },
]

// Prochaines sessions : { formation: 'initiation', date: '2027-01-16', places: 6 }
// Laisser vide tant que les dates ne sont pas confirmées.
export const sessions = []
