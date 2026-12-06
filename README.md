# Swifty Companion

Application mobile de consultation des profils étudiants de l'École 42. L'utilisateur saisit un login, et l'application affiche le profil complet récupéré depuis l'API intra 42 : informations, niveau, wallet, compétences et projets. Le backend gère l'authentification auprès de l'API 42 pour que les secrets OAuth ne quittent jamais le serveur.

## Fonctionnalités clés

- **Recherche de profil** — saisie d'un login 42 et affichage du profil correspondant.
- **Vue profil détaillée** — photo, login, niveau, email, wallet et localisation.
- **Onglets Projets / Compétences** — liste des projets (note, réussite/échec) et barres de progression des compétences.
- **Gestion d'erreurs** — login introuvable (404), erreurs API 42, erreurs réseau et erreurs serveur distinguées et remontées à l'interface.

## Stack technique

| Couche | Technologies |
| --- | --- |
| Frontend | React 19 · React Native · Expo · NativeWind / TailwindCSS · TypeScript |
| Backend | Fastify · Axios · TypeScript (runtime Node natif) |
| API externe | API intra 42 (OAuth2 `client_credentials`) |
| Tunnel dev | ngrok |

## Architecture

- **`backend/`** — serveur Fastify qui interroge l'API 42 et expose le profil au frontend.
- **`frontend/`** — application Expo qui affiche la recherche et le profil.

## Sécurité

- Secrets OAuth 42 (`FORTYTWO_UID` / `FORTYTWO_SECRET`) côté backend uniquement, jamais exposés au client.
- Variables d'environnement hors du dépôt (`.env` ignoré, `.env.example` fourni).

## Démarrage

### Backend

```bash
cd backend
npm install
cp .env.example .env   # renseigner FORTYTWO_UID et FORTYTWO_SECRET
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # renseigner EXPO_PUBLIC_API_URL
npm start
```
