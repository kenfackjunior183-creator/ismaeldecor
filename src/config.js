// ============================================================
//  C'EST LE SEUL FICHIER À MODIFIER
// ============================================================

export const CONTACT = {
  // Numéro WhatsApp avec l'indicatif, chiffres uniquement. Exemple : '237612345678'
  whatsapp: '237640221784',
  // Lien complet de la page Facebook. Exemple : 'https://www.facebook.com/nom.de.la.page'
  facebook: 'https://www.facebook.com/profile.php?id=61585460678303',
}

// Photo facultative pour l'accueil. Placez-la dans public, par exemple :
// public/photos/accueil.jpg puis indiquez 'photos/accueil.jpg' ci-dessous.
export const PHOTO_ACCUEIL = 'photos/WhatsApp Image 2026-12-22 at 21.19.09.jpeg'

// PHOTOS
// 1. Copiez l'image dans public/photos/vitrerie, platrerie ou decoration
// 2. Ajoutez son nom de fichier dans la liste correspondante ci-dessous
//    Exemple : vitrerie: ['porte-salon.jpg', 'fenetre-villa.jpg'],
// Attention : majuscules et minuscules comptent (photo.JPG n'est pas photo.jpg)
export const PHOTOS = {
  vitrerie: [
    'vitrerie-01.jpg',
    'vitrerie-02.jpg',
    'vitrerie-03.jpg',
    'vitrerie-04.jpg',
    'vitrerie-05.jpg',
    'vitrerie-06.jpg',
    'vitrerie-07.jpg',
    'vitrerie-08.jpg',
    'vitrerie-09.jpg',
    'vitrerie-10.jpg',
    'vitrerie-11.jpg',
  ],
  platrerie: [
    'platrerie-01.jpg',
    'platrerie-02.jpg',
    'platrerie-03.jpg',
    'platrerie-04.jpg',
    'platrerie-05.jpg',
    'platrerie-06.jpg',
    'platrerie-07.jpg',
    'platrerie-08.jpg',
    'platrerie-09.jpg',
    'platrerie-10.jpg',
    'platrerie-11.jpg',
    'platrerie-12.jpg',
  ],
  decoration: [
    'decoration-01.jpg',
    'decoration-02.jpg',
    'decoration-03.jpg',
    'decoration-04.jpg',
    'decoration-05.jpg',
    'decoration-06.jpg',
  ],
}

export const SERVICES = [
  {
    id: 'vitrerie',
    titre: 'Vitrerie et menuiserie alu',
    texte: 'Portes et fenêtres en aluminium et en vitre, fabriquées aux dimensions de votre ouverture.',
  },
  {
    id: 'platrerie',
    titre: 'Plâtrerie et plafonds',
    texte: 'Plafonds et travaux de plâtre, du plus simple au plus travaillé.',
  },
  {
    id: 'decoration',
    titre: 'Décoration',
    texte: 'Décoration intérieure et extérieure pour mettre en valeur votre maison ou votre commerce.',
  },
]
