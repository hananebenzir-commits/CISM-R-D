# 📸 Guide des Images - CISM R&D

## 🎯 Images Nécessaires

### 1. Hero Background (Priorité Haute)

**Fichier :** `images/hero/laboratory-background.mp4` OU `.jpg`

**Type :** Vidéo (format MP4) ou Image (JPG/PNG)

**Taille recommandée :** 
- Vidéo : 1920x1080px, max 10 MB
- Image : 1920x1080px, optimisée < 500 KB

**Mots-clés de recherche :**
- "laboratory equipment"
- "science research lab"
- "modern laboratory"
- "scientific instruments"
- "chemistry lab"

**Sources recommandées :**

#### Vidéos
- **Pexels Videos** : https://www.pexels.com/videos/
  - Rechercher : "laboratory" ou "science"
  - Gratuit, sans attribution requise
  
- **Pixabay Videos** : https://pixabay.com/videos/
  - Rechercher : "lab equipment"
  - Libre de droits

- **Coverr** : https://coverr.co/
  - Section "Technology" ou "Business"

#### Images
- **Unsplash** : https://unsplash.com/
  - Recherche : "laboratory equipment science"
  - Très haute qualité
  
- **Pexels** : https://www.pexels.com/
  - Recherche : "modern laboratory"
  
- **Pixabay** : https://pixabay.com/
  - Recherche : "science lab"

### 2. Images Secteurs (Priorité Moyenne)

**Fichiers nécessaires :**

#### GreenTech
- `images/secteurs/greentech.jpg`
- **Mots-clés :** "renewable energy", "sustainability", "green technology", "environmental science"

#### HealthTech
- `images/secteurs/healthtech.jpg`
- **Mots-clés :** "medical technology", "healthcare innovation", "biotechnology", "medical research"

#### Industrie
- `images/secteurs/industrie.jpg`
- **Mots-clés :** "industrial manufacturing", "3D printing", "precision engineering", "factory automation"

#### Agroalimentaire
- `images/secteurs/agroalimentaire.jpg`
- **Mots-clés :** "food testing", "agriculture science", "food quality control", "laboratory food"

**Taille recommandée :** 800x600px, optimisée < 200 KB chacune

### 3. Favicon (Priorité Haute)

**Fichier :** `favicon.png`

**Taille :** 32x32px ou 64x64px

**Format :** PNG avec transparence

**Options :**
1. Créer avec Canva : https://www.canva.com/
2. Utiliser un générateur : https://favicon.io/
3. Designer vous-même (Adobe Illustrator, Figma)

**Suggestion :** 
- Initiales "CR" (CISM R&D)
- Symbole scientifique (atome, molécule, éprouvette)
- Couleur : bleu (#1E4D8B)

### 4. Logo (Optionnel)

**Fichier :** `images/logo.png`

**Taille :** 300x100px environ (format paysage)

**Format :** PNG avec transparence

**Alternative :** 
Le site utilise actuellement un logo texte stylisé (CISM R&D) qui fonctionne très bien.

## 🛠️ Outils d'Optimisation

### Compression d'Images

1. **TinyPNG** : https://tinypng.com/
   - Réduit jusqu'à 70% sans perte visible
   - Supporte PNG et JPG
   
2. **Compressor.io** : https://compressor.io/
   - Très efficace pour JPG
   
3. **Squoosh** : https://squoosh.app/
   - Outil Google, très puissant
   - Conversion WebP

### Redimensionnement

1. **Canva** : https://www.canva.com/
   - Interface simple
   - Redimensionnement facile

2. **Photopea** : https://www.photopea.com/
   - Alternative gratuite à Photoshop
   - Fonctionne en ligne

3. **ILoveIMG** : https://www.iloveimg.com/
   - Batch processing
   - Multiples outils

## 📋 Checklist Images

### Étape 1 : Téléchargement
- [ ] Hero background (vidéo ou image)
- [ ] GreenTech secteur
- [ ] HealthTech secteur
- [ ] Industrie secteur
- [ ] Agroalimentaire secteur
- [ ] Favicon

### Étape 2 : Optimisation
- [ ] Redimensionner aux bonnes dimensions
- [ ] Compresser (< 500 KB pour hero, < 200 KB pour secteurs)
- [ ] Convertir en WebP (optionnel mais recommandé)
- [ ] Renommer correctement

### Étape 3 : Organisation
```
images/
├── hero/
│   └── laboratory-background.jpg (ou .mp4)
├── secteurs/
│   ├── greentech.jpg
│   ├── healthtech.jpg
│   ├── industrie.jpg
│   └── agroalimentaire.jpg
└── favicon.png (à la racine du projet)
```

### Étape 4 : Test
- [ ] Vérifier que toutes les images s'affichent
- [ ] Tester sur mobile
- [ ] Vérifier le temps de chargement

## 🎨 Suggestions Créatives

### Pour la Hero Section

**Option 1 : Vidéo Professionnelle**
- Laboratoire moderne avec scientifiques au travail
- Équipements de pointe en action
- Durée : 10-30 secondes en boucle

**Option 2 : Image Statique Impactante**
- Gros plan sur des équipements scientifiques
- Laboratoire moderne et épuré
- Éclairage professionnel

**Option 3 : Diaporama d'Images** (nécessite modification JS)
- 3-4 images qui défilent automatiquement
- Transition douce (fade)

### Pour les Secteurs

**Cohérence Visuelle :**
- Même style photographique
- Même tonalité de couleurs
- Même angle de vue si possible

**Exemples de Compositions :**
- **GreenTech :** Panneaux solaires, éoliennes, nature + technologie
- **HealthTech :** Équipement médical moderne, microscope, cellules
- **Industrie :** Robot, impression 3D, usinage CNC
- **Agroalimentaire :** Laboratoire alimentaire, analyse, produits frais

## 🔄 Formats Modernes

### WebP (Recommandé)

**Avantages :**
- 30% plus léger que JPG
- Qualité équivalente
- Support moderne

**Conversion :**
```bash
# Avec Squoosh.app (en ligne)
# ou avec cwebp (ligne de commande)
cwebp -q 80 input.jpg -o output.webp
```

**Usage dans HTML :**
```html
<picture>
    <source srcset="image.webp" type="image/webp">
    <img src="image.jpg" alt="Description">
</picture>
```

## 📱 Images Responsive

### Différentes Tailles

Pour de meilleures performances, créer plusieurs versions :

```
greentech.jpg       # Desktop 800x600
greentech-md.jpg    # Tablet 600x450
greentech-sm.jpg    # Mobile 400x300
```

### Lazy Loading

Le site utilise déjà le lazy loading pour toutes les images avec `data-src`.

## ⚡ Performance

### Objectifs
- Hero : < 500 KB
- Secteurs : < 200 KB chacune
- Favicon : < 10 KB
- **Total images : < 2 MB**

### Test de Performance
Après avoir ajouté toutes les images :
1. Aller sur https://pagespeed.web.dev/
2. Tester votre site
3. Score cible : > 90/100

## 💡 Astuces Pro

### Image de Secours

Si vous ne trouvez pas d'image parfaite immédiatement :

1. **Utiliser un gradient temporaire :**
```css
background: linear-gradient(135deg, #1E4D8B 0%, #2E74B5 100%);
```

2. **Utiliser un motif géométrique :**
```css
background: linear-gradient(45deg, #1E4D8B 25%, transparent 25%),
            linear-gradient(-45deg, #2E74B5 25%, transparent 25%);
```

3. **SVG Placeholder :**
Utiliser des illustrations SVG gratuites de Undraw.co

## 📞 Besoin d'Aide ?

### Photographie Professionnelle
Si vous avez un budget, engager un photographe pour :
- Photos du vrai laboratoire CISM
- Photos des équipements
- Photos de l'équipe

**Avantages :**
- Authenticité
- Cohérence
- Unique

### Banques d'Images Premium

Si le budget le permet :
- **Shutterstock** : https://www.shutterstock.com/
- **Getty Images** : https://www.gettyimages.com/
- **Adobe Stock** : https://stock.adobe.com/

Mais les sources gratuites mentionnées plus haut sont amplement suffisantes !

---

**Bonne recherche d'images ! 📸**
