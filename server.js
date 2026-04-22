const express = require('express')
const path = require('path')
const RestaurantController = require('./app/controllers/RestaurantController')

const app = express()
const PORT = process.env.PORT || 3000

// Static files
app.use(express.static(path.join(__dirname, 'public')))

// Helper: render HTML template
function renderPage(res, template, data = {}) {
  const fs = require('fs')
  let html = fs.readFileSync(path.join(__dirname, 'resources/views', template), 'utf-8')
  // Simple template variable replacement
  return res.send(html)
}

// ─── ROUTES ───────────────────────────────────────────────────────────────────

// HOME
app.get('/', (req, res) => {
  const { threeStars, twoStars, bibs } = RestaurantController.getFeatured()
  const stats = RestaurantController.getStats()
  const fs = require('fs')
  let html = fs.readFileSync(path.join(__dirname, 'resources/views/home.html'), 'utf-8')
  res.send(html)
})

// SWIPE
app.get('/decouverte', (req, res) => {
  const fs = require('fs')
  let html = fs.readFileSync(path.join(__dirname, 'resources/views/swipe.html'), 'utf-8')
  res.send(html)
})

// POUR TOI
app.get('/pour-toi', (req, res) => {
  const fs = require('fs')
  let html = fs.readFileSync(path.join(__dirname, 'resources/views/pour-toi.html'), 'utf-8')
  res.send(html)
})

// API endpoints (for JS to fetch data)
app.get('/api/featured', (req, res) => {
  const data = RestaurantController.getFeatured()
  res.json(data)
})

app.get('/api/swipe-cards', (req, res) => {
  const cards = RestaurantController.getSwipeCards(40)
  res.json(cards)
})

app.get('/api/social-feed', (req, res) => {
  const data = RestaurantController.getSocialFeed()
  res.json(data)
})

app.get('/api/stats', (req, res) => {
  const stats = RestaurantController.getStats()
  res.json(stats)
})

// 404
app.use((req, res) => {
  res.status(404).send('<h1>404 - Page not found</h1>')
})

app.listen(PORT, () => {
  console.log(`\n🌟 MICHELIN APP running on http://localhost:${PORT}\n`)
  console.log('  Routes:')
  console.log('  → GET /           Home')
  console.log('  → GET /decouverte Swipe (Tinder-style)')
  console.log('  → GET /pour-toi   Pour Toi (Bershka-style)\n')
})
