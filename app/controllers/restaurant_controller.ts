import type { HttpContext } from '@adonisjs/core/http'
import { restaurants } from './home_controller.js'

export default class RestaurantController {
  async show({ params, view, response }: HttpContext) {
    const restaurant = restaurants.find((r) => r.id === parseInt(params.id))
    if (!restaurant) return response.redirect('/')
    return view.render('restaurant', { restaurant })
  }

  async list({ response }: HttpContext) {
    return response.json(restaurants)
  }
}
