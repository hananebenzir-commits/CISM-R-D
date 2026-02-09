# 🚀 Guide de Démarrage Rapide - CISM R&D

## ⏱️ En 5 Minutes

### Étape 1 : Extraction (30 secondes)
Extraire tous les fichiers dans un dossier sur votre ordinateur ou serveur.

### Étape 2 : Ouvrir dans un Navigateur (10 secondes)
Double-cliquer sur `index.html` pour voir le site en local.

### Étape 3 : Ajouter les Images (2 minutes)
Le site fonctionne déjà, mais pour un rendu optimal :

1. **Vidéo Hero (optionnel) :**
   - Télécharger une vidéo de laboratoire depuis Pexels/Pixabay
   - Placer dans `images/hero/laboratory-background.mp4`
   - OU utiliser une image `laboratory-background.jpg`

2. **Images Secteurs :**
   - Télécharger 4 images pour : GreenTech, HealthTech, Industrie, Agroalimentaire
   - Placer dans `images/secteurs/`

### Étape 4 : Personnaliser (2 minutes)
Ouvrir `index.html` et remplacer :
- `+212 (0)X XX XX XX XX` → votre téléphone
- `contact@cism.ma` → votre email
- Adresse dans le footer

### Étape 5 : Tester (30 secondes)
- Rafraîchir la page
- Tester le menu mobile (réduire la fenêtre)
- Cliquer sur les onglets "Secteurs"
- Scroller pour voir les animations

## ✅ C'est Fait !

Votre site est prêt ! 🎉

## 🎨 Personnalisation Avancée (Optionnel)

### Changer les Couleurs (1 minute)
Ouvrir `css/variables.css` :
```css
--primary-color: #1E4D8B;  /* Votre couleur principale */
--secondary-color: #70AD47; /* Votre couleur secondaire */
--accent-orange: #C55A11;   /* Accent/CTA */
```

### Modifier le Logo (1 minute)
Dans `index.html`, chercher `.logo` et remplacer par :
```html
<div class="logo">
    <a href="index.html">
        <img src="images/logo.png" alt="CISM R&D">
    </a>
</div>
```

## 🌐 Mettre en Ligne

### Serveur Web
1. Uploader tous les fichiers via FTP
2. Pointer votre domaine vers le dossier
3. C'est tout !

### GitHub Pages (Gratuit)
1. Créer un repo GitHub
2. Uploader les fichiers
3. Activer GitHub Pages dans Settings
4. Votre site est en ligne !

## 📱 Test Multi-Appareils

### Chrome DevTools
1. F12 pour ouvrir
2. Cliquer sur l'icône mobile (Toggle device toolbar)
3. Tester différentes tailles

### Responsive
Le site s'adapte automatiquement :
- ✅ Mobile (< 576px)
- ✅ Tablet (768px)
- ✅ Desktop (992px+)

## 🐛 Problèmes Courants

### Les styles ne s'appliquent pas
➡️ Vérifier que tous les fichiers CSS sont dans le dossier `css/`

### Le JavaScript ne fonctionne pas
➡️ Vérifier la console (F12) pour les erreurs
➡️ Vérifier que les fichiers JS sont dans `js/`

### Les images ne s'affichent pas
➡️ Vérifier les chemins dans `index.html`
➡️ S'assurer que les images sont dans `images/`

### Le menu mobile ne s'ouvre pas
➡️ Vérifier que `navigation.js` est bien chargé
➡️ Ouvrir la console et vérifier les erreurs

## 📞 Support

### Documentation Complète
Lire `README.md` pour tous les détails

### Fichiers Inclus
Consulter `INDEX.md` pour la liste complète

## 🎯 Prochaines Étapes

1. **Créer les autres pages** (plateforme.html, services.html, etc.)
2. **Configurer le formulaire de contact** (backend requis)
3. **Optimiser les images** (TinyPNG, WebP)
4. **SEO** (sitemap.xml, robots.txt, Google Analytics)

## 💡 Astuces Pro

### Test Local avec Serveur
```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server
```
Puis ouvrir : `http://localhost:8000`

### Validation HTML/CSS
- [W3C Validator](https://validator.w3.org/)
- [CSS Validator](https://jigsaw.w3.org/css-validator/)

### Performance
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)

## 🏆 Checklist de Lancement

- [ ] ✅ Site fonctionne en local
- [ ] ✅ Toutes les images ajoutées
- [ ] ✅ Coordonnées personnalisées
- [ ] ✅ Testé sur mobile
- [ ] ✅ Testé sur différents navigateurs
- [ ] ⏳ Optimisation images
- [ ] ⏳ Formulaire de contact configuré
- [ ] ⏳ Uploadé sur le serveur
- [ ] ⏳ Domaine configuré
- [ ] 🚀 SITE EN LIGNE !

---

**Besoin d'aide ?** Consultez `README.md` pour des instructions détaillées.

**Bon lancement ! 🎉**
