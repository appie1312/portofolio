# Portfolio Abdulkadir Abdalla

React-portfolio gebouwd met Vite, React Router, Bootstrap en SCSS.

## Lokaal starten

```bash
npm install
npm run dev
```

## Controleren

```bash
npm run lint
npm run build
```

## Deployen op Vercel

1. Push deze map naar een GitHub-repository.
2. Importeer de repository in Vercel.
3. Vercel gebruikt automatisch `npm run build` en publiceert `dist`.
4. Voeg eventueel `VITE_AUTORIJSCHOOL_URL` toe bij **Settings > Environment Variables** als de Laravel-demo online staat.

De SPA-rewrite in `vercel.json` zorgt dat directe links zoals `/over-mij` en `/projecten/pokemon` blijven werken.
