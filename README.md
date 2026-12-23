# Site Ismaël Décor (React PWA)

Il faut Node.js 22.12 ou plus récent.

```bash
npm install
npm run dev       # voir le site en local
npm run build     # créer le dossier dist/ à mettre en ligne
npm run preview   # tester la version finale (PWA comprise)
```

## Personnaliser (un seul fichier : `src/config.js`)

**WhatsApp** : `whatsapp: '237XXXXXXXXX'` (indicatif 237, sans + ni espaces).

**Facebook** : `facebook: 'https://www.facebook.com/...'`. Le bouton apparaît dès que le lien est rempli.

**Photo de l’accueil** :
1. Copiez votre réalisation dans `public/photos`, par exemple `public/photos/accueil.jpg`.
2. Dans `src/config.js`, remplacez `PHOTO_ACCUEIL = ''` par `PHOTO_ACCUEIL = 'photos/accueil.jpg'`.
3. Enregistrez puis relancez le site. Laissez la valeur vide pour conserver le visuel temporaire.

**Photos** :
1. Copier les images dans `public/photos/vitrerie`, `platrerie` ou `decoration`.
2. Écrire leurs noms dans `PHOTOS`, par exemple `vitrerie: ['porte1.jpg', 'fenetre2.jpg']`.

Conseils : largeur d'environ 1200 px, moins de 300 Ko par photo (outil gratuit : squoosh.app).
Éviter les espaces et les accents dans les noms de fichiers.

## Mettre en ligne (Netlify ou Vercel)

Importer le projet : commande de build `npm run build`, dossier publié `dist`.
Sur Netlify, on peut aussi glisser-déposer le dossier `dist` sur app.netlify.com/drop.

Après chaque modification, relancer le build et remettre en ligne.
