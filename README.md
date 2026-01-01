# CourtagePro — Premium (base GitHub)

Base **Express + DB locale** + UI premium (Accueil / Devis / Client / Artisan / Admin).

## Démarrer en local
```bash
npm install
npm run dev
```
Puis ouvre:
- http://localhost:3000/ (Accueil)
- http://localhost:3000/devis (Formulaire → enregistre en DB)
- http://localhost:3000/admin (Admin → liste les demandes)

## Déployer (Render / Railway)
- Build: `npm install`
- Start: `npm start`

> ⚠️ Cette base utilise une base locale (`database.sqlite`). Sur certains hébergeurs, le disque peut être éphémère.
> Pour une vraie prod, on migrera vers PostgreSQL (V2).

## Structure
- `server.js` : serveur Express + API
- `public/` : pages premium + assets
