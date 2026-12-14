# ChronoLieux 📍 — Application de Temps de Présence Google Maps

**ChronoLieux** est une application web PWA (Progressive Web App) 100% privée et sécurisée qui vous permet d'analyser et de compiler le temps passé dans vos différents lieux à partir de votre historique de positions Google Maps (ou sauvegarde Google Account).

---

## 🌟 Fonctionnalités

- 🔒 **100% Privé & Local :** Vos fichiers JSON ne quittent jamais votre navigateur.
- 📱 **Progressive Web App (PWA) :** Installable sur l'écran d'accueil de n'importe quel smartphone **iPhone (Safari)** ou **Android (Chrome)**.
- 📍 **Détection & Sélection des lieux :** Liste déroulante dynamique de tous les lieux trouvés dans votre historique (Domicile, Travail, Restaurants, etc.).
- 📅 **Filtre de Période :** Ce mois-ci, le mois dernier, année en cours, ou période personnalisée sur mesure.
- 📊 **Tableau de bord & Graphiques :**
  - KPI : Temps total cumulé, nombre de lieux uniques, nombre de visites, lieu le plus fréquenté.
  - Graphiques de répartition (Barres Top 10 et camembert par temps passé).
  - Tableau synthétique avec durée totale, pourcentage et durée moyenne par visite.
  - Modal d'historique détaillé pour chaque lieu (heures d'arrivée et de départ).
- 💾 **Exportation CSV :** Export des résultats au format CSV compatible Excel et Numbers.

---

## 🚀 Installation & Déploiement sur GitHub Pages

### Étape 1 : Activer GitHub Pages (Gratuit)
1. Allez sur votre dépôt GitHub : `https://github.com/<votre-pseudo>/Compile_position_Gg`
2. Cliquez sur **Settings** (Paramètres du dépôt).
3. Dans le menu de gauche, cliquez sur **Pages**.
4. Sous **Build and deployment** > **Source**, choisissez **Deploy from a branch**.
5. Sélectionnez la branche `main` (ou `master`) et le dossier `/ (root)`, puis cliquez sur **Save**.

### Étape 2 : Utiliser sur iPhone & Android
1. Ouvrez l'adresse générée par GitHub Pages (ex: `https://<votre-pseudo>.github.io/Compile_position_Gg/`) sur Safari ou Chrome.
2. Cliquez sur **Partager / Menu** > **« Ajouter à l'écran d'accueil »**.
3. Votre application mobile est prête !

---

## 💻 Lancer en local

```bash
python -m http.server 8080
```
Puis ouvrez `http://localhost:8080` dans votre navigateur.
