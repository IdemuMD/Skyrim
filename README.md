# Kulturmøter i Skyrim

Interaktiv lore-nettside bygget med Node.js, Express, EJS og CSS.

Siden lar brukeren velge kulturmøter i Skyrim via et kart og lese om kulturene,
konflikten og utfordringene i hvert område.

## Kjør prosjektet

```bash
npm install
npm run dev
```

Åpne deretter `http://localhost:3000`.

## Struktur

- `server.js` setter opp Express, ruter og EJS-rendering.
- `data/project.js` inneholder loretekst, kulturmøter og kilder.
- `views/index.ejs` er hovedmalen.
- `public/styles.css` og `public/app.js` inneholder styling og interaktivitet.
