# Hello Next Mobile

Application React Native (Expo) inspirée de hello_next, regroupant des utilitaires pratiques.

## Fonctionnalités

- **Calculatrice** – Calculs basiques (+, −, ×, ÷)
- **Générateur de phrase de passe** – Génère des phrases de passe avec 4 à 5 mots
- **Convertisseur** – (À venir)
- **Sélecteur de couleurs** – (À venir)
- **Convertisseur de texte** – (À venir)
- **Traducteur** – (À venir)
- **Correcteur d’orthographe** – (À venir)
- **Générateur QR Code** – (À venir)

## Démarrage

```bash
# Installer les dépendances (déjà fait)
npm install

# Lancer l'app
npm start
```

Puis ouvrez l’app avec Expo Go sur votre téléphone, ou lancez :

- `npm run android` pour Android
- `npm run ios` pour iOS (sur macOS)
- `npm run web` pour le web

## Structure

```
src/
├── navigation/
│   └── types.ts       # Types pour la navigation
└── screens/
    ├── HomeScreen.tsx         # Accueil
    ├── CalculatriceScreen.tsx # Calculatrice
    ├── PassephraseScreen.tsx  # Générateur de passe
    └── PlaceholderScreen.tsx  # Écran placeholder
```
