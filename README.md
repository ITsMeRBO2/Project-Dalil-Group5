# Dalil App - Guide d'Installation

Ce projet est une application React Native (Expo). Voici les étapes pour l'exécuter sur un autre ordinateur.

## Prérequis

- **Node.js**: Doit être installé (version 14 ou plus récente recommandée).
- **Compte Expo**: (Optionnel mais recommandé pour les tests sur téléphone).

## Étapes d'installation

1. **Télécharger le projet** : Copie tout le dossier du projet sur ton PC.
   > **Note** : Tu peux supprimer le dossier `node_modules` avant de copier pour gagner de la place, il sera recréé par l'étape suivante.

2. **Ouvrir le terminal** :
   - Ouvre un terminal (Command Prompt, PowerShell ou Terminal dans VS Code).
   - Déplace-toi dans le dossier du projet :
     ```bash
     cd chemin/vers/le/dossier/du/projet
     ```

3. **Installer les dépendances** :
   Exécute cette commande pour installer tous les paquets nécessaires (cela crée/recrée le dossier `node_modules`) :
   ```bash
   npm install
   ```
   *Ou si tu préfères yarn : `yarn install`*

4. **Lancer l'application** :
   Une fois l'installation terminée, lance le serveur de développement :
   ```bash
   npx expo start
   ```

## Tester l'application

- **Sur un téléphone physique** :
  - Installe l'application **Expo Go** depuis l'App Store ou Google Play.
  - Scanne le **QR Code** qui s'affiche dans le terminal avec l'app Expo Go.

- **Sur un émulateur Android (PC)** :
  - Appuie sur la touche **`a`** dans le terminal une fois le serveur lancé.

- **Dans le navigateur (Web)** :
  - Appuie sur la touche **`w`** dans le terminal.

## Résolution de problèmes courants

- **Erreur "opensslErrorStack"** : Essaie de lancer avec cette commande :
  ```bash
  SET NODE_OPTIONS=--openssl-legacy-provider && npx expo start
  ```
- **Erreur de cache** : Si quelque chose semble bizarre, vide le cache :
  ```bash
  npx expo start --clear
  ```
