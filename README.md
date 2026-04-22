# 🌟 MICHELIN Guide — Nouvelle Génération

> Application web mobile-first répondant à la problématique : **Comment le Guide Michelin peut-il reconquérir un marché plus jeune face aux réseaux sociaux et influenceurs ?**

---

## 🚀 Lancement

```bash
npm install
npm start
# → http://localhost:3000
```

---

## 📱 Les 3 pages

### 1. `/` — Accueil (Michelin Guide moderne)
- Header collant avec logo Michelin + Bibendum
- Hero avec stats en temps réel (18 908 restaurants, 154 tables 3 étoiles, 52 pays)
- Barre de recherche + filtres par catégorie (pills scrollables)
- **Carrousel horizontal** — 3 étoiles (8 restaurants), 2 étoiles (6 restaurants)
- **Bib Gourmand** en liste verticale
- Band CTA → page Swipe
- Nav inférieure fixe avec bouton central "Swipe"

### 2. `/decouverte` — Swipe Tinder 🔥
- Pile de cartes swipables (touch + souris)
- **Swipe droite** → Sauvegarder ❤
- **Swipe gauche** → Passer ✕
- **Swipe haut** → Super Like ⭐
- Données réelles depuis le CSV Michelin (restaurants étoilés + Bib)
- Stamps animés OUVRE / NOPE / SUPER
- Bouton Rewind (annuler le dernier swipe)
- Compteur de tables sauvegardées
- Toast notifications

### 3. `/pour-toi` — Feed Bershka-style ✨
- Hero editorial plein écran
- **Tags trending** scrollables (#PlatsDuMoment, #ChefsTendance, etc.)
- **Grille editoriale** asymétrique (grand/petit/moyen) avec images food des réseaux
- Badges (🔥 VIRAL, 📈 TOP, ⭐ MICHELIN)
- Section **Reels Food** (format stories verticales)
- **Spotlight** — restaurants étoilés inspirés de ta liste
- **Top Tables du Moment** — classement trending
- Bouton Save (♡ → ♥) sur chaque post
- CTA vers le Swipe

---

## 🗂 Structure du projet

```
michelin-app/
├── server.js                          # Serveur Express (équivalent Adonis routes/kernel)
├── app/
│   └── controllers/
│       └── RestaurantController.js    # Parsing CSV + endpoints métier
├── resources/
│   └── views/
│       ├── home.html                  # Page Accueil
│       ├── swipe.html                 # Page Découverte (Tinder)
│       └── pour-toi.html             # Page Pour Toi (Bershka)
├── data/
│   └── restaurants.csv               # 18 908 restaurants Michelin
└── public/                           # Assets statiques
```

---

## 🎨 Choix design

| Page | Inspiration | Typographies | Couleurs |
|------|-------------|--------------|----------|
| Accueil | Michelin app modernisée | Cormorant Garamond + Bebas Neue + DM Sans | Michelin Red #E4002B + Crème |
| Swipe | Tinder × Michelin | Cormorant Garamond + DM Sans | Dark #0D0D0D + Red |
| Pour Toi | Bershka editorial | Barlow Condensed + Cormorant | Dark #0A0A0A + Gold |

---

## 📊 Données

Le fichier `data/restaurants.csv` contient **18 908 restaurants** issus du guide Michelin officiel :
- 154 restaurants **3 étoiles**
- 536 restaurants **2 étoiles**
- 3 145 restaurants **1 étoile**
- 3 566 **Bib Gourmand**
- 52 pays couverts

---

## 💡 Réponse à la problématique

Cette app répond à la question stratégique en 3 axes :

1. **Accueil** → Repositionner le Guide comme **référence premium** avec une UX mobile-first moderne
2. **Swipe** → Adopter les **codes des apps Gen Z** (Tinder, Hinge) pour rendre la découverte gastronomique addictive
3. **Pour Toi** → Intégrer l'**esthétique des réseaux sociaux** (Bershka, TikTok, Instagram) pour montrer que Michelin peut cohabiter avec les influenceurs tout en restant prescripteur d'excellence
