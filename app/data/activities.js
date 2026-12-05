// Les huit univers gourmands affichés sur l’accueil.
// `to` pointe vers la page ou le filtre correspondant.

export const activities = [
  {
    id: 'personnalises',
    title: 'Gâteaux personnalisés',
    description: 'Pièces sculpturales imaginées sur mesure selon votre thème.',
    to: '/creations?categorie=personnalises',
    image: '/images/univers/gateaux-personnalises.jpg',
    alt: 'Gâteau personnalisé rose poudré et voiles de chocolat blanc',
  },
  {
    id: 'patisseries',
    title: 'Pâtisseries',
    description: 'Entremets délicats, tartelettes et desserts individuels de saison.',
    to: '/creations?categorie=patisseries',
    image: '/images/univers/patisseries.jpg',
    alt: 'Pâtisseries fines et entremets individuels',
  },
  {
    id: 'wedding',
    title: 'Wedding cakes',
    description: 'Pièces montées contemporaines et florales pour votre union.',
    to: '/creations?categorie=wedding',
    image: '/images/univers/wedding-cakes.jpg',
    alt: 'Wedding cake à trois étages orné de roses blanches',
  },
  {
    id: 'gourmandises',
    title: 'Petites gourmandises',
    description: 'Macarons, financiers et mignardises artisanales à partager.',
    to: '/creations?categorie=gourmandises',
    image: '/images/univers/petites-gourmandises.jpg',
    alt: 'Assortiment de macarons, financiers et mini tartelettes',
  },
  {
    id: 'anniversaire',
    title: 'Gâteaux d’anniversaire',
    description: 'Des gâteaux festifs et raffinés pour célébrer chaque année.',
    to: '/creations?categorie=anniversaire',
    image: '/images/univers/anniversaire.jpg',
    alt: 'Gâteau d’anniversaire aux figues fraîches et vanille',
  },
  {
    id: 'cupcakes',
    title: 'Cupcakes et muffins',
    description: 'Glaçages travaillés et textures moelleuses aux saveurs fines.',
    to: '/creations?categorie=cupcakes',
    image: '/images/univers/cupcakes.jpg',
    alt: 'Cupcakes gastronomiques à la crème rose et vanille',
  },
  {
    id: 'evenements',
    title: 'Cocktails et événements',
    description: 'Buffets sucrés et plateaux de réception pour vos invités.',
    to: '/services',
    image: '/images/univers/evenements.jpg',
    alt: 'Buffet sucré pour cocktails et réceptions',
  },
  {
    id: 'formation',
    title: 'Formation en pâtisserie',
    description: 'Apprenez les gestes justes et les techniques de finition.',
    to: '/formation',
    image: '/images/univers/formation.jpg',
    alt: 'Atelier de formation en pâtisserie et cake design',
  },
]
