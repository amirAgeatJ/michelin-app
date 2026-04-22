import type { HttpContext } from '@adonisjs/core/http'
import { restaurants } from './home_controller.js'

export default class SwipeController {
  async index({ view }: HttpContext) {
    // Shuffle for discovery
    const shuffled = [...restaurants].sort(() => Math.random() - 0.5)
    return view.render('swipe', { restaurants: shuffled })
  }

  async action({ params, request, response }: HttpContext) {
    const { id } = params
    const { action } = request.body() // 'like' | 'pass' | 'super'

    // In production, save to user preferences DB
    return response.json({
      success: true,
      restaurantId: id,
      action,
      message: action === 'like' ? 'Ajouté à vos favoris !' : 'Restaurant ignoré',
    })
  }
}
