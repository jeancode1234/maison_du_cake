// Catalogue des créations.
// Pour ajouter une création : copier un objet, changer l’id, la catégorie et l’image.
// Déposer la photo dans public/images/creations/ (voir README).
// Contenus de démonstration : à remplacer par vos créations réelles.

export const categories = [
  { id: 'tous', label: 'Toutes' },
  { id: 'personnalises', label: 'Gâteaux personnalisés' },
  { id: 'anniversaire', label: 'Gâteaux d’anniversaire' },
  { id: 'wedding', label: 'Wedding cakes' },
  { id: 'patisseries', label: 'Pâtisseries' },
  { id: 'cupcakes', label: 'Cupcakes et muffins' },
  { id: 'gourmandises', label: 'Petites gourmandises' },
]

export const products = [
  {
    id: 'eclat-framboise-rose',
    name: 'L’Éclat Framboise & Rose',
    category: 'patisseries',
    description: 'Mousse légère à l’eau de rose, compotée de framboises fraîches et biscuit amande.',
    image: '/images/creations/eclat-framboise-rose.jpg',
    alt: 'Entremets framboise et rose sur assiette blanche',
    featured: true,
  },
  {
    id: 'couronne-praline',
    name: 'Couronne Praliné Noisette & Or',
    category: 'patisseries',
    description: 'Pâte à choux croustillante, crème mousseline au praliné noisette et éclats dorés.',
    image: '/images/creations/couronne-praline.jpg',
    alt: 'Couronne pâtissière au praliné noisette décorée d’or',
    featured: true,
  },
  {
    id: 'piece-montee-jardin',
    name: 'Pièce Montée Jardin Blanc',
    category: 'wedding',
    description: 'Trois étages sur mesure habillés de crème meringuée et de fleurs fraîches sélectionnées.',
    image: '/images/creations/piece-montee-jardin.jpg',
    alt: 'Pièce montée blanche à trois étages ornée de fleurs fraîches',
    featured: true,
  },
  {
    id: 'gateau-figues-vanille',
    name: 'Gâteau aux figues et vanille',
    category: 'anniversaire',
    description: 'Un gâteau festif aux figues fraîches et à la vanille, pour célébrer chaque année.',
    image: '/images/creations/gateau-figues-vanille.jpg',
    alt: 'Gâteau d’anniversaire aux figues fraîches et vanille',
  },
  {
    id: 'gateau-rose-personnalise',
    name: 'Gâteau personnalisé rose poudré',
    category: 'personnalises',
    description: 'Pièce sculpturale imaginée selon votre thème, avec voiles de chocolat blanc.',
    image: '/images/creations/gateau-rose-personnalise.jpg',
    alt: 'Gâteau rose poudré aux voiles de chocolat blanc',
  },
  {
    id: 'cupcakes-gastronomiques',
    name: 'Cupcakes gastronomiques',
    category: 'cupcakes',
    description: 'Glaçage travaillé et texture moelleuse aux saveurs fines.',
    image: '/images/creations/cupcakes-gastronomiques.jpg',
    alt: 'Cupcakes à la crème rose et vanille',
  },
  {
    id: 'macarons-assortiment',
    name: 'Assortiment de macarons et financiers',
    category: 'gourmandises',
    description: 'Mignardises artisanales à partager, en coffret ou sur plateau.',
    image: '/images/creations/macarons-assortiment.jpg',
    alt: 'Assortiment de macarons et financiers',
  },
]
