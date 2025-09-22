# IPTV Premium - Site Web

Un site web moderne et interactif pour la vente d'abonnements IPTV, développé avec React et Tailwind CSS.

## 🚀 Fonctionnalités

- **Design moderne et responsive** avec Tailwind CSS
- **Navigation fluide** avec React Router
- **5 pages principales** : Accueil, Tarifs, Blog, À propos, Contact
- **Images et vidéos personnalisables** dans le dossier `/src/assets/`
- **Optimisé SEO** avec meta tags et structure sémantique
- **Animations et interactions** pour une expérience utilisateur optimale
- **Formulaire de contact** fonctionnel
- **Sections personnalisables** pour backgrounds et images

## 🎨 Schéma de couleurs

- **Fond principal** : Blanc (#FFFFFF)
- **Barre de navigation** : Bleu (#1976D2)
- **Boutons CTA** : Orange (#FB8C00)
- **Titres** : Bleu foncé (#0D47A1)
- **Texte standard** : Gris foncé (#212121)
- **Sections secondaires** : Gris clair (#F5F5F5)

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.js       # Barre de navigation
│   ├── Footer.js       # Pied de page
│   ├── Hero.js         # Section hero
│   ├── TestimonialCard.js
│   ├── PricingCard.js
│   └── BlogCard.js
├── pages/              # Pages principales
│   ├── Home.js         # Page d'accueil
│   ├── Pricing.js      # Page tarifs
│   ├── Blog.js         # Page blog
│   ├── About.js        # Page à propos
│   └── Contact.js      # Page contact
├── assets/             # Images et vidéos
│   ├── images/         # Images du site
│   └── videos/         # Vidéos de fond
├── App.js              # Composant principal avec routage
├── index.js            # Point d'entrée
└── index.css           # Styles Tailwind CSS
```

## 🛠️ Installation

1. **Installer les dépendances** :
   ```bash
   npm install
   ```

2. **Démarrer le serveur de développement** :
   ```bash
   npm start
   ```

3. **Ouvrir dans le navigateur** :
   ```
   http://localhost:3000
   ```

## 🖼️ Personnalisation des images

### Images de fond
Remplacez les images dans `/src/assets/images/` :
- `hero-bg.jpg` - Fond de la section hero
- `cta-bg.jpg` - Fond des sections CTA
- `contact-bg.jpg` - Fond de la page contact

### Images des packs tarifaires
- `pack-1month.jpg` - Pack 1 mois
- `pack-6months.jpg` - Pack 6 mois
- `pack-12months.jpg` - Pack 12 mois

### Images des articles de blog
Ajoutez vos propres images d'articles dans `/src/assets/images/` et mettez à jour les références dans `src/pages/Blog.js`.

## 🎥 Personnalisation des vidéos

Ajoutez vos vidéos dans `/src/assets/videos/` :
- `hero-bg.mp4` - Vidéo de fond pour la section hero
- `cta-bg.mp4` - Vidéo de fond pour les sections CTA

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte à tous les écrans :
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🔧 Technologies utilisées

- **React 18** - Framework JavaScript
- **React Router 6** - Navigation entre pages
- **Tailwind CSS** - Framework CSS
- **HTML5** - Structure sémantique
- **CSS3** - Animations et transitions

## 📈 SEO et Performance

- Meta tags optimisés pour chaque page
- Structure HTML sémantique
- Images avec attributs alt
- Chargement optimisé des ressources
- Design mobile-first

## 🚀 Déploiement

Pour déployer le site :

1. **Build de production** :
   ```bash
   npm run build
   ```

2. **Déployer le dossier `build/`** sur votre hébergeur

## 📞 Support

Pour toute question ou personnalisation :
- Email : support@iptvpremium.com
- WhatsApp : +33 1 23 45 67 89

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

---

**IPTV Premium** - Votre partenaire de confiance pour un divertissement illimité.
