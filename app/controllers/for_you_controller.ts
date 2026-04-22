import type { HttpContext } from '@adonisjs/core/http'
import { restaurants } from './home_controller.js'

export const socialPosts = [
  {
    id: 1,
    restaurantId: 3,
    restaurantName: 'Ober Mamma',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&q=80',
    user: '@sofia.eats',
    likes: '42.1K',
    caption: 'La meilleure pasta de Paris 🍝',
    tags: ['#bigmamma', '#pasta', '#paris'],
    platform: 'instagram',
    isVertical: true,
  },
  {
    id: 2,
    restaurantId: 1,
    restaurantName: 'Septime',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
    user: '@lucas.foodie',
    likes: '18.3K',
    caption: 'Un seul mot : SUBLIME ⭐',
    tags: ['#septime', '#étoilé', '#bistronomie'],
    platform: 'tiktok',
    isVertical: false,
  },
  {
    id: 3,
    restaurantId: 5,
    restaurantName: 'Kamo',
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80',
    user: '@marie.tokyo',
    likes: '31.7K',
    caption: 'Paris x Tokyo, le collab ultime 🇯🇵',
    tags: ['#kamo', '#fusion', '#japon'],
    platform: 'instagram',
    isVertical: true,
  },
  {
    id: 4,
    restaurantId: 6,
    restaurantName: 'Clover Grill',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80',
    user: '@alexis.grill',
    likes: '25.9K',
    caption: 'Carnivore season 🔥🥩',
    tags: ['#grill', '#viande', '#paris'],
    platform: 'tiktok',
    isVertical: false,
  },
  {
    id: 5,
    restaurantId: 4,
    restaurantName: 'Mimosa',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    user: '@elena.luxe',
    likes: '56.2K',
    caption: '2 étoiles, 0 compromis ✨',
    tags: ['#mimosa', '#hautecuisine', '#finedining'],
    platform: 'instagram',
    isVertical: true,
  },
  {
    id: 6,
    restaurantId: 2,
    restaurantName: 'Le Chateaubriand',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80',
    user: '@theo.chef',
    likes: '14.8K',
    caption: 'Menu surprise = meilleure décision de ma vie',
    tags: ['#chateaubriand', '#avantgarde'],
    platform: 'tiktok',
    isVertical: false,
  },
  {
    id: 7,
    restaurantId: 7,
    restaurantName: 'ERH',
    image: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80',
    user: '@nini.umami',
    likes: '9.4K',
    caption: 'Hidden gem du 2ème 🫙',
    tags: ['#erh', '#kappo', '#hiddengem'],
    platform: 'instagram',
    isVertical: true,
  },
  {
    id: 8,
    restaurantId: 8,
    restaurantName: 'Frenchie',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3b42?w=600&q=80',
    user: '@camille.paris',
    likes: '22.1K',
    caption: 'Le classique qui ne déçoit jamais 💛',
    tags: ['#frenchie', '#bistronomie'],
    platform: 'instagram',
    isVertical: false,
  },
]

export const trendingTopics = [
  { label: 'Néo-bistrots', count: '2.1M posts', hot: true },
  { label: 'Omakase Paris', count: '890K posts', hot: true },
  { label: 'Big Mamma', count: '4.3M posts', hot: false },
  { label: 'Natural Wine', count: '1.2M posts', hot: true },
  { label: 'Fine Dining Gen Z', count: '560K posts', hot: false },
]

export default class ForYouController {
  async index({ view }: HttpContext) {
    return view.render('for_you', {
      posts: socialPosts,
      trendingTopics,
      restaurants,
    })
  }
}
