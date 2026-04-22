import router from '@adonisjs/core/services/router'

const HomeController = () => import('#controllers/home_controller')
const SwipeController = () => import('#controllers/swipe_controller')
const ForYouController = () => import('#controllers/for_you_controller')
const RestaurantController = () => import('#controllers/restaurant_controller')

router.get('/', [HomeController, 'index'])
router.get('/swipe', [SwipeController, 'index'])
router.get('/pour-toi', [ForYouController, 'index'])
router.get('/restaurant/:id', [RestaurantController, 'show'])
router.get('/search', [HomeController, 'search'])

// API routes for AJAX
router.get('/api/restaurants', [RestaurantController, 'list'])
router.post('/api/swipe/:id', [SwipeController, 'action'])
