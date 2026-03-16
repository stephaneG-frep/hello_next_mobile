# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# Ma Boite à Outils — Application React Native / Expo

Application mobile multi-outils construite avec Expo et React Native. Elle regroupe des utilitaires pratiques accessibles depuis un menu principal en grille.

**A multi-tool mobile app built with Expo and React Native. It groups practical utilities accessible from a grid-style home menu.**

---

## Commandes / Commands

```bash
# Lancer le serveur de développement / Start dev server
npm start

# Lancer sur Android / Run on Android
npm run android

# Lancer sur iOS / Run on iOS (macOS uniquement / macOS only)
npm run ios

# Lancer sur le web / Run on web
npm run web
```

Aucun linter ni suite de tests n'est configurée pour l'instant.
*No linter or test suite is currently configured.*

---

## Architecture

L'application utilise **React Navigation** (native stack) pour gérer la navigation entre écrans. Le point d'entrée est `App.tsx`, qui déclare la pile de navigation et enveloppe l'app dans les providers requis (`GestureHandlerRootView`, `SafeAreaProvider`, `NavigationContainer`).

*The app uses **React Navigation** (native stack) for screen navigation. The entry point is `App.tsx`, which declares the navigation stack and wraps the app in required providers (`GestureHandlerRootView`, `SafeAreaProvider`, `NavigationContainer`).*

### Navigation

- Les types de routes sont centralisés dans [src/navigation/types.ts](src/navigation/types.ts) (`RootStackParamList`).
- Certains écrans reçoivent un paramètre `{ title: string }` via la navigation (ex: `Convertisseur`, `Couleurs`, `Texte`, `Traducteur`, `Correcteur`, `QRCode`).
- `Home` et `Calculatrice` n'ont pas de paramètres, `Passephrase` non plus.

*Route types are centralized in [src/navigation/types.ts](src/navigation/types.ts). Some screens receive a `{ title: string }` param via navigation.*

### Écrans / Screens (`src/screens/`)

| Écran | Description |
|-------|-------------|
| `HomeScreen` | Grille de tuiles, point d'entrée de navigation |
| `CalculatriceScreen` | Calculatrice basique (+, −, ×, ÷, %, ±) |
| `PassephraseScreen` | Générateur de phrase de passe |
| `ConvertisseurScreen` | Conversion d'unités |
| `CouleursScreen` | Sélecteur couleurs (HEX, RGB, HSL) — utilise `reanimated-color-picker` |
| `TexteScreen` | Conversion de texte (Base64, Hex, JSON) |
| `TraducteurScreen` | Traduction vers 10 langues européennes |
| `CorrecteurScreen` | Correcteur orthographique et grammatical |
| `QRCodeScreen` | Génération de QR code depuis un email |
| `PlaceholderScreen` | Écran modèle réutilisable pour nouveaux outils |

### Conventions UI

- Thème sombre fixe : fond `#1a2035`, cartes `#242d42`, surfaces `#2d3855`
- Texte principal `#e2e8f0`, texte secondaire `#94a3b8`
- Chaque écran gère son propre `StyleSheet` inline
- Chaque écran expose un bouton "← Retour" appelant `navigation.goBack()`
- La navigation vers un écran depuis `HomeScreen` se fait via `navigation.navigate(screen)` (pas de paramètres pour la plupart des écrans)

*Dark theme fixed: background `#1a2035`, cards `#242d42`, surfaces `#2d3855`. Each screen manages its own inline `StyleSheet` and exposes a back button.*

### Ajouter un nouvel écran / Adding a new screen

1. Créer `src/screens/MonOutil Screen.tsx` (s'inspirer de `PlaceholderScreen.tsx`)
2. Ajouter la route dans `src/navigation/types.ts` (`RootStackParamList`)
3. Importer et déclarer le `<Stack.Screen>` dans `App.tsx`
4. Ajouter une entrée dans le tableau `apps` de `HomeScreen.tsx`

*1. Create the screen file. 2. Add the route to `RootStackParamList`. 3. Register it in `App.tsx`. 4. Add a card entry in `HomeScreen.tsx`.*
