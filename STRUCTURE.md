# Structure du projet

Ce fichier décrit brièvement les dossiers et fichiers essentiels du projet.

- **backend/** : application Spring Boot (Maven)
  - `pom.xml` : configuration Maven et dépendances.
  - **src/main/java/** : code source Java organisé par package `com.fantasy.football`.
    - **config/** : classes de configuration (CORS, initialisation, etc.).
    - **controller/** : points d'entrée REST (ex: `AuthController`, `TeamController`).
    - **dto/** : objets de transfert (requests/responses). 
    - **model/** : entités JPA (ex: `User`, `Player`).
    - **repository/** : interfaces Spring Data (accès à la base).
    - **service/** : logique métier (authentification, scoring, etc.).
  - **src/main/resources/** : fichiers de configuration (`application.properties`) et ressources.
  - **target/** : artefacts de build (généré, ne pas versionner).

- **src/** (frontend actuel) : application React/Vite (recommandé de déplacer dans `frontend/`)
  - `index.html` : page d'entrée.
  - `package.json` : scripts et dépendances Node.
  - `src/` : code TypeScript/React
    - `main.tsx`, `App.tsx` : point d'entrée et composant principal.
    - **components/** : UI (Dashboard, Players, MyTeam, Leaderboard, Auth pages).
    - **services/** : appels API (`api.ts`).
    - `*.css` : styles.

- **root files** :
  - `README.md` : (mettre ici les instructions d'exécution et structure) — à créer/compléter.
  - `.gitignore` : fichiers à exclure du dépôt.
  - `vite.config.ts`, `tsconfig.json` : config frontend.

- **Bonnes pratiques / recommandations** :
  - Séparer clairement frontend et backend : déplacer le dossier frontend vers `frontend/` à la racine.
  - Versionner seulement le code source (pas `target/`, ni `node_modules/`).
  - Ajouter un `README.md` racine avec commandes d'exécution (`mvn spring-boot:run`, `npm install && npm run dev`).
  - Fournir des configurations Run/Debug pour IntelliJ (Spring Boot) et une configuration npm pour le frontend.

- **Commandes utiles** :

Backend (dans `backend/`)

```powershell
mvn clean package
mvn spring-boot:run
```

Frontend (si déplacé dans `frontend/`)

```powershell
npm install
npm run dev
```
