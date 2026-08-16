export const brand = {
  name: "Chez Les Frères",
  founder: "Baris Polat",
  since: 2013,
  tagline: "Tacos, kebabs & fast food halal depuis 2013",
  story: {
    headline: "Une histoire de famille, de passion et de générosité",
    paragraphs: [
      "Tout a commencé en 2013 quand Baris a ouvert son premier snack à Metz. Une envie simple : bien nourrir les gens du quartier, avec des portions généreuses et de la vraie bonne viande.",
      "Dix ans plus tard, le succès est au rendez-vous. Les clients sont fidèles, les avis parlent d'eux-mêmes. Alors en 2023, Baris ouvre une deuxième adresse à Bouzonville — sa ville d'adoption.",
      "Aujourd'hui, Chez Les Frères c'est deux adresses, une équipe soudée, et toujours la même promesse : des tacos qui donnent envie de revenir."
    ]
  },
  social: {
    instagram: "https://www.instagram.com/chez_les_freres/",
    facebook: "https://www.facebook.com/p/Baris-Chez-Les-Freres-100081495518884/",
    snapchat: "baris57320",
  },
  ordering: {
    ubereatsMetz: "https://www.ubereats.com/fr/store/chez-les-freres/Ms8GZQbMSxmfmgC5bYoq4g",
  },
};

export const locations = [
  {
    slug: "metz",
    city: "Metz",
    address: "6 Rue de Paris, 57000 Metz",
    phone: "+33 3 54 62 68 69",
    phoneDisplay: "03 54 62 68 69",
    rating: "8,8/10",
    reviews: "549 avis",
    ratingSource: "Mappy",
    hours: [
      { days: "Lundi – Samedi", time: "11h – 14h · 17h30 – 2h" },
      { days: "Dimanche", time: "Fermé" },
    ],
    hoursNote: null, // ← AJOUTÉ
    delivery: "Livraison Uber Eats disponible",
    maps: "https://www.google.com/maps/search/?api=1&query=6+Rue+de+Paris+57000+Metz",
    since: 2013,
  },
  {
    slug: "bouzonville",
    city: "Bouzonville",
    address: "14 Rue de Chauvigny, 57320 Bouzonville",
    phone: "+33 3 56 67 87 96",
    phoneDisplay: "03 56 67 87 96",
    rating: "4,9/5",
    reviews: "68 avis",
    ratingSource: "Google",
    hours: [
      { days: "Lundi – Dimanche", time: "Horaires variables" },
    ],
    hoursNote: "Horaires exacts à confirmer", // ← AJOUTÉ
    delivery: "À emporter · Livraison à confirmer",
    maps: "https://www.google.com/maps/search/?api=1&query=14+Rue+de+Chauvigny+57320+Bouzonville",
    since: 2023,
    highlight: "Le mieux noté de Bouzonville",
  },
];

export const signature = [
  {
    name: "Menu Tacos 2 viandes",
    description: "Le préféré des habitués. Deux viandes au choix, sauce maison, frites croustillantes.",
    price: "14,20 €",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b26?w=1200&q=75&auto=format",
    tag: "Best-seller",
    rating: "90%",
    ratingCount: "398 avis",
  },
  {
    name: "Menu Tacos 3 viandes",
    description: "Pour les très grosses envies. Trois viandes, généreux, comme à la maison.",
    price: "17,20 €",
    image: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=1200&q=75&auto=format",
    tag: "Le plus noté",
    rating: "94%",
    ratingCount: "129 avis",
  },
  {
    name: "Tacos Kebab",
    description: "Le classique indétrônable. Viande kebab goûteuse, frites, sauce blanche.",
    price: "12,90 €",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1200&q=75&auto=format",
    tag: null,
  },
];
export const customerThemes = [
  {
    icon: "🍟",
    title: "Portions généreuses",
    description: "Ici, on ne compte pas. Les tacos débordent, les assiettes sont copieuses.",
    quote: "La garniture est abondante, il y a beaucoup de viande",
  },
  {
    icon: "🥩",
    title: "Bonne viande",
    description: "Viande de qualité, bien assaisonnée, cuisson parfaite.",
    quote: "La viande est top, bien relevée",
  },
  {
    icon: "🔥",
    title: "Frites croustillantes",
    description: "Celles dont tout le monde parle. Croustillantes dehors, fondantes dedans.",
    quote: "Les frites craquantes comme il faut",
  },
  {
    icon: "⚡",
    title: "Service rapide",
    description: "Même aux coups de feu, l'équipe gère efficacement.",
    quote: "Service rapide et efficace même lors des coups de feu",
  },
  {
    icon: "🤝",
    title: "Équipe sympa",
    description: "Accueil convivial, staff souriant et attentionné.",
    quote: "Le personnel est convivial et attentif",
  },
  {
    icon: "💶",
    title: "Prix raisonnables",
    description: "Bon rapport qualité-prix pour des portions généreuses.",
    quote: "Le rapport qualité-prix est bon",
  },
];

// ═══════════════════════════════════════════════════════════════
// MENU — Prix connus = Uber Eats Metz. Le reste = à confirmer.
// ═══════════════════════════════════════════════════════════════
export const menu = [
  {
    cat: "Menus Tacos",
    items: [
      { n: "Menu Tacos 1 viande", p: null },
      { n: "Menu Tacos 2 viandes", p: "14,20 €" },
      { n: "Menu Tacos 3 viandes", p: "17,20 €" },
    ],
  },
  {
    cat: "Tacos",
    items: [
      { n: "Tacos 1 viande", p: null },
      { n: "Tacos 2 viandes", p: null },
      { n: "Tacos 3 viandes", p: null },
      { n: "Tacos Kebab", p: "12,90 €" },
    ],
  },
  {
    cat: "Menus Sandwichs",
    items: [
      { n: "Menu Sandwich Kebab", p: null },
    ],
  },
  {
    cat: "Sandwichs",
    items: [
      { n: "Sandwich Kebab", p: null },
      { n: "Sandwich Poulet", p: null },
    ],
  },
  {
    cat: "Burgers",
    items: [
      { n: "Burger Classique", p: null },
      { n: "Burger Double", p: null },
    ],
  },
  {
    cat: "Paninis",
    items: [
      { n: "Panini Kebab", p: null },
      { n: "Panini Poulet", p: null },
    ],
  },
  {
    cat: "Tex-Mex",
    items: [
      { n: "Wraps", p: null },
      { n: "Burritos", p: null },
    ],
  },
  {
    cat: "Assiettes",
    items: [
      { n: "Assiette Kebab", p: null },
      { n: "Assiette Mixte", p: null },
    ],
  },
  {
    cat: "Accompagnements",
    items: [
      { n: "Frites", p: null },
      { n: "Salade", p: null },
    ],
  },
  {
    cat: "Boissons",
    items: [
      { n: "Sodas", p: null },
      { n: "Eau", p: null },
    ],
  },
  {
    cat: "Desserts",
    items: [
      { n: "À confirmer", p: null },
    ],
  },
];