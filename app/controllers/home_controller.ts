import type { HttpContext } from '@adonisjs/core/http'

// Mock data - in production, this would come from a database
export const restaurants = [
  {
    id: 1,
    name: 'Septime',
    chef: 'Bertrand Grébaut',
    stars: 1,
    category: 'Contemporain',
    cuisine: 'Bistronomique',
    price: '€€€',
    arrondissement: '11ème',
    city: 'Paris',
    address: '80 Rue de Charonne, Paris',
    description: 'Une cuisine du moment, végétale et marine, servie dans un cadre industriel-chic.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80',
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80',
    ],
    tags: ['#trending', '#végétal', '#paris11'],
    rating: 4.8,
    reviews: 2847,
    badge: 'COUP DE COEUR',
    trendScore: 98,
  },
  {
    id: 2,
    name: 'Le Chateaubriand',
    chef: 'Inaki Aizpitarte',
    stars: 1,
    category: 'Créatif',
    cuisine: 'Avant-garde',
    price: '€€€€',
    arrondissement: '11ème',
    city: 'Paris',
    address: '129 Avenue Parmentier, Paris',
    description: 'Cuisine basque réinventée dans un bistrot parisien emblématique. Menu unique, surprise totale.',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80',
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80',
    ],
    tags: ['#basque', '#surprise', '#avantgarde'],
    rating: 4.7,
    reviews: 1923,
    badge: 'ICONIQUE',
    trendScore: 94,
  },
  {
    id: 3,
    name: 'Ober Mamma',
    chef: 'Collectif Big Mamma',
    stars: 0,
    category: 'Italien',
    cuisine: 'Trattoria moderne',
    price: '€€',
    arrondissement: '11ème',
    city: 'Paris',
    address: '107 Boulevard Richard Lenoir, Paris',
    description: 'La dolce vita à Paris. Pasta fraîche, ambiance folle, vibe instagrammable au max.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80',
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80',
    ],
    tags: ['#bigmamma', '#pasta', '#instafood'],
    rating: 4.5,
    reviews: 8412,
    badge: 'VIRAL',
    trendScore: 99,
  },
  {
    id: 4,
    name: 'Mimosa',
    chef: 'Julia Sedefdjian',
    stars: 2,
    category: 'Méditerranéen',
    cuisine: 'Haute cuisine',
    price: '€€€€€',
    arrondissement: '8ème',
    city: 'Paris',
    address: '5 Rue du Commandant Rolland, Paris',
    description: 'La plus jeune cheffe étoilée de France sublime les saveurs méditerranéennes avec une précision absolue.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80',
    ],
    tags: ['#2étoiles', '#méditerranée', '#hautecuisine'],
    rating: 4.9,
    reviews: 654,
    badge: '2 ÉTOILES',
    trendScore: 91,
  },
  {
    id: 5,
    name: 'Kamo',
    chef: 'Taku Sekine',
    stars: 1,
    category: 'Japonais-Français',
    cuisine: 'Fusion créative',
    price: '€€€',
    arrondissement: '9ème',
    city: 'Paris',
    address: '12 Rue de Douai, Paris',
    description: 'Tokyo rencontre Paris dans une fusion délicate et poétique. Chaque plat raconte un voyage.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&q=80',
      'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80',
    ],
    tags: ['#japon', '#fusion', '#omakase'],
    rating: 4.8,
    reviews: 1102,
    badge: 'INCONTOURNABLE',
    trendScore: 96,
  },
  {
    id: 6,
    name: 'Clover Grill',
    chef: 'Jean-François Piège',
    stars: 0,
    category: 'Grill',
    cuisine: 'Viande premium',
    price: '€€€',
    arrondissement: '1er',
    city: 'Paris',
    address: '6 Rue Bailleul, Paris',
    description: 'La viande comme art. Flammes, braises et convivialité dans un écrin contemporain.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80',
      'https://images.unsplash.com/photo-1602030028438-4cf153cbf6b8?w=400&q=80',
    ],
    tags: ['#grill', '#viande', '#carnivore'],
    rating: 4.6,
    reviews: 3201,
    badge: 'BEST GRILL',
    trendScore: 87,
  },
  {
    id: 7,
    name: 'ERH',
    chef: 'Ryunosuke Naito',
    stars: 1,
    category: 'Japonais',
    cuisine: 'Kappo',
    price: '€€€€',
    arrondissement: '2ème',
    city: 'Paris',
    address: '6 Rue du Mail, Paris',
    description: 'Le kappo dans toute sa splendeur. Technique japonaise irréprochable, ingrédients du terroir français.',
    image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80',
      'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80',
    ],
    tags: ['#kappo', '#japan', '#finedining'],
    rating: 4.9,
    reviews: 423,
    badge: 'SECRET GEM',
    trendScore: 92,
  },
  {
    id: 8,
    name: 'Frenchie',
    chef: 'Gregory Marchand',
    stars: 1,
    category: 'Bistronomique',
    cuisine: 'Moderne française',
    price: '€€€',
    arrondissement: '2ème',
    city: 'Paris',
    address: '5 Rue du Nil, Paris',
    description: 'L\'adresse qui a lancé la bistronomie. Produits de saison, technique maîtrisée, salle intimiste.',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80',
    foodImages: [
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',
      'https://images.unsplash.com/photo-1476224203421-9ac39bcb3b42?w=400&q=80',
    ],
    tags: ['#frenchie', '#bistronomie', '#ruedunil'],
    rating: 4.7,
    reviews: 5630,
    badge: 'CLASSIQUE',
    trendScore: 89,
  },
]

export const categories = [
  { id: 'all', label: 'Tout', emoji: '✨' },
  { id: 'starred', label: 'Étoilés', emoji: '⭐' },
  { id: 'trending', label: 'Trending', emoji: '🔥' },
  { id: 'nouveau', label: 'Nouveaux', emoji: '🆕' },
  { id: 'japonais', label: 'Japonais', emoji: '🍜' },
  { id: 'grill', label: 'Grill', emoji: '🥩' },
  { id: 'vegetal', label: 'Végétal', emoji: '🌿' },
  { id: 'italien', label: 'Italien', emoji: '🍝' },
]

export default class HomeController {
  async index({ view }: HttpContext) {
    const featured = restaurants.slice(0, 4)
    const trending = restaurants.sort((a, b) => b.trendScore - a.trendScore).slice(0, 6)

    return view.render('home', {
      restaurants: featured,
      trending,
      categories,
    })
  }

  async search({ request, view }: HttpContext) {
    const query = request.input('q', '').toLowerCase()
    const results = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.cuisine.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query) ||
        r.chef.toLowerCase().includes(query)
    )
    return view.render('search', { results, query, categories })
  }
}
