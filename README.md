# CISM R&D - Site Web Professionnel

Site web moderne et responsive pour la plateforme CISM R&D - Innovation Scientifique et Technologique au Service de l'Excellence.

## 📋 Contenu du Projet

### Structure des Fichiers

```
cism-rd-website/
│
├── index.html              # Page d'accueil
│
├── css/
│   ├── reset.css          # Reset CSS
│   ├── variables.css      # Variables CSS (couleurs, espacements, etc.)
│   ├── main.css           # Styles globaux et utilitaires
│   ├── header.css         # Styles du header et navigation
│   ├── footer.css         # Styles du footer
│   ├── responsive.css     # Styles responsive
│   └── pages/
│       └── home.css       # Styles spécifiques page d'accueil
│
├── js/
│   ├── main.js           # Script principal
│   ├── navigation.js     # Gestion de la navigation
│   ├── tabs.js           # Système d'onglets
│   └── utils.js          # Fonctions utilitaires
│
└── images/               # Dossier pour les images
    ├── hero/
    ├── services/
    ├── laboratoires/
    └── secteurs/
```

## 🚀 Installation

### 1. Extraction des Fichiers

Extraire tous les fichiers dans un dossier de votre serveur web.

### 2. Ajout des Images

**IMPORTANT:** Vous devez ajouter les images suivantes pour un rendu optimal :

#### Hero Section (Video Background)
- `images/hero/laboratory-background.mp4` - Vidéo de fond pour la section hero
- Alternative : Utiliser une image fixe `images/hero/laboratory-background.jpg`

#### Secteurs
- `images/secteurs/greentech.jpg`
- `images/secteurs/healthtech.jpg`
- `images/secteurs/industrie.jpg`
- `images/secteurs/agroalimentaire.jpg`

**Sources d'images recommandées :**
- [Unsplash](https://unsplash.com) - Rechercher "laboratory", "science", "technology"
- [Pexels](https://pexels.com) - Images gratuites haute qualité
- [Pixabay](https://pixabay.com) - Images libres de droits

### 3. Configuration du Favicon

Ajouter un fichier `favicon.png` à la racine du projet.

### 4. Personnalisation

#### Modifier les Coordonnées

Dans `index.html`, remplacer :
- `+212 (0)X XX XX XX XX` par votre numéro de téléphone
- `contact@cism.ma` par votre email
- L'adresse dans le footer

#### Modifier les Couleurs

Dans `css/variables.css`, vous pouvez personnaliser :
- Les couleurs principales (`--primary-color`, `--secondary-color`, etc.)
- Les espacements
- Les tailles de police

## 🎨 Fonctionnalités Implémentées

### ✅ Page d'Accueil Complète

- [x] Hero section avec video background
- [x] Section statistiques avec animation de compteurs
- [x] Services (4 piliers principaux)
- [x] Secteurs d'activité avec système d'onglets
- [x] Laboratoires (6 laboratoires spécialisés)
- [x] Section "Pourquoi nous choisir"
- [x] Accréditations et certifications
- [x] Call-to-action final

### ✅ Navigation

- [x] Header sticky au scroll
- [x] Menu responsive avec hamburger mobile
- [x] Sous-menus
- [x] Sélecteur de langue
- [x] Espace client
- [x] Bouton CTA

### ✅ Fonctionnalités JavaScript

- [x] Smooth scroll
- [x] Animation des compteurs au scroll
- [x] Bouton scroll to top
- [x] Lazy loading des images
- [x] Système d'onglets pour les secteurs
- [x] Menu mobile avec toggle
- [x] Validation de formulaires
- [x] Accordéon (pour FAQ)
- [x] Toast notifications

### ✅ Responsive Design

- [x] Mobile First
- [x] Breakpoints : 576px, 768px, 992px, 1200px, 1400px
- [x] Menu hamburger sur mobile
- [x] Grids adaptatifs
- [x] Images responsives

## 📱 Pages Additionnelles à Créer

Le site inclut actuellement la page d'accueil complète. Voici les autres pages à créer en suivant la même structure :

1. **plateforme.html** - À propos de CISM R&D
2. **services.html** - Services détaillés
3. **laboratoires.html** - Liste détaillée des laboratoires et équipements
4. **secteurs.html** - 10 secteurs d'activité
5. **qualite.html** - Accréditations et qualité
6. **ressources.html** - Documentation, FAQ, Blog
7. **contact.html** - Formulaire de contact et demande de devis

## 🎯 Prochaines Étapes

### 1. Vidéo Hero Background

Si vous n'avez pas de vidéo, modifiez la section hero dans `index.html` :

```html
<!-- Remplacer la section .hero-video-wrapper par une image -->
<div class="hero-video-wrapper">
    <img src="images/hero/laboratory-background.jpg" alt="CISM R&D" class="hero-video">
    <div class="hero-overlay"></div>
</div>
```

### 2. Formulaire de Contact Fonctionnel

Dans `js/utils.js`, la classe `FormValidator` inclut une simulation d'envoi. Pour connecter à une vraie API :

```javascript
// Dans la méthode submitForm() de FormValidator
fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(Object.fromEntries(formData))
})
.then(response => response.json())
.then(data => {
    this.setLoadingState(false);
    this.showSuccess('Message envoyé avec succès !');
    this.form.reset();
})
.catch(error => {
    this.setLoadingState(false);
    Toast.error('Une erreur est survenue. Veuillez réessayer.');
});
```

### 3. Optimisation des Images

Utiliser des outils comme :
- [TinyPNG](https://tinypng.com) pour compresser les images
- Convertir en WebP pour de meilleures performances

### 4. SEO

- Ajouter un fichier `sitemap.xml`
- Créer un fichier `robots.txt`
- Implémenter Google Analytics
- Ajouter des balises Open Graph pour les réseaux sociaux

## 🔧 Personnalisation Avancée

### Changer la Police

Dans `index.html`, modifier les Google Fonts :

```html
<link href="https://fonts.googleapis.com/css2?family=VotrePolice:wght@400;600;700&display=swap" rel="stylesheet">
```

Puis dans `css/variables.css` :

```css
--font-heading: 'VotrePolice', sans-serif;
```

### Ajouter une Section

1. Créer le HTML dans `index.html`
2. Ajouter les styles dans `css/pages/home.css`
3. Si nécessaire, ajouter du JavaScript dans `js/main.js`

## 📊 Performances

### Optimisations Incluses

- CSS organisé en modules
- JavaScript chargé en defer
- Lazy loading des images
- Animations optimisées CSS
- Utilisation de variables CSS
- Code commenté et structuré

### Tests Recommandés

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- Test responsive : Chrome DevTools

## 🌐 Compatibilité Navigateurs

- ✅ Chrome (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Edge (dernières versions)
- ⚠️ Internet Explorer : Non supporté (utilise des fonctionnalités modernes)

## 📝 Notes Importantes

### Accessibilité

Le site inclut :
- ARIA labels
- Navigation au clavier
- Contraste de couleurs suffisant
- Focus visible sur les éléments interactifs

### Performance

- Toutes les images doivent être optimisées
- Utiliser un CDN pour Font Awesome et Google Fonts
- Activer la compression Gzip sur le serveur
- Mettre en cache les ressources statiques

## 🆘 Support

Pour toute question ou problème :
1. Vérifier que tous les fichiers CSS et JS sont bien liés
2. Vérifier la console du navigateur pour les erreurs
3. S'assurer que les chemins des images sont corrects

## 📄 Licence

© 2026 CISM R&D - Tous droits réservés

---

**Développé avec ❤️ pour CISM R&D**
