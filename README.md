# Pokédex — Field Guide

A React-based Pokédex that browses [PokéAPI](https://pokeapi.co/) data, built with **Vite** + **React Router** for the *08 Assignment 2* hand-in.

## Features

- **Paginated catalog** — 20 Pokémon per page with Prev/Next controls.
- **Detail view** — click any specimen to see types, base stats (with bars),
  abilities, height, weight, base XP, habitat, and a Pokédex flavor entry,
  rendered inside a stylised handheld-device chrome.
- **Multiple pages** — `Pokédex`, `Types`, `About`, plus a `404` route.
- **React Router** via `createHashRouter` so deep links work on GitHub Pages.
- **Filter** the current page by name or type.
- **In-memory cache** so revisiting pages is instant.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This project uses `gh-pages` and `createHashRouter`, so deployment is straightforward:

1. Push this project to a GitHub repo (e.g. `pokedex`).
2. In `vite.config.js`, set `base` to `'/<your-repo-name>/'` (e.g. `'/pokedex/'`).
   The default `'./'` works for most cases, but the explicit repo path is the
   safest choice if you're seeing 404s on assets.
3. Run:

   ```bash
   npm run deploy
   ```

   This builds the app and pushes the `dist/` folder to a `gh-pages` branch.
4. In your repo on GitHub: **Settings → Pages → Source → `gh-pages` branch / root**.

After a minute or so your site will be live at
`https://<user>.github.io/<repo-name>/`.

## Project structure

```
src/
  components/    # Layout, PokemonCard
  pages/         # PokedexPage, PokemonDetailPage, TypesPage, AboutPage, NotFoundPage
  styles/        # global.css (design system)
  utils/         # api.js — PokéAPI helpers + cache
  main.jsx       # Router + entrypoint
```

## Credits

All Pokémon data and sprites are served by [PokéAPI](https://pokeapi.co/).
Pokémon and all related media are © Nintendo / Game Freak / The Pokémon
Company. This is an unofficial educational project.
