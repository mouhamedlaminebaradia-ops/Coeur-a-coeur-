# Cœur à Cœur MVP

Plateforme d'écoute et de mise en relation avec des experts (Couples, Femmes, Jeunes, Éducation sexuelle).
Application Web Responsive + PWA.

## Fonctionnalités

- **4 Catégories de besoin** (Couples, Femmes, Jeunes, Éducation).
- **Audio Guides** et Text-to-Speech (Accessibilité).
- **Liste d'experts** avec filtrage.
- **Profil Expert** avec contact WhatsApp / Téléphone.
- **Feedback** (Texte + Enregistrement vocal).
- **Mode Offline** (PWA).

## Installation

1. Pré-requis : `node` (v18+) et `npm`.
2. Installer les dépendances :
   ```bash
   npm install
   ```

## Démarrage (Développement)

```bash
npm run dev
```

## Build (Production)

Pour générer les fichiers statiques dans `dist/` :

```bash
npm run build
```

Pour prévisualiser le build localement :

```bash
npm run preview
```

## Structure du Projet

- `src/components`: Composants réutilisables (AudioPlayer, ExpertCard, etc.)
- `src/pages`: Pages principales (Home, ExpertList, etc.)
- `src/services`: Logique métier (ExpertService, FeedbackService, TTS)
- `src/data`: Mock data (experts.json)
- `src/types`: Définitions TypeScript
