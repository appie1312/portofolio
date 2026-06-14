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
npm test
npm run build
```

## Deployen op Vercel

1. Push deze map naar een GitHub-repository.
2. Importeer de repository in Vercel.
3. Vercel gebruikt automatisch `npm run build` en publiceert `dist`.

De build maakt voor iedere openbare route een HTML-bestand met eigen SEO-metadata. De rewrites in `vercel.json` serveren deze bestanden en gebruiken voor overige React-routes de SPA-fallback.
