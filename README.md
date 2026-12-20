# Papergoat

Statyczna strona wizytówkowa niezależnego studia **Papergoat**, gotowa do wdrożenia na **GitHub Pages** lub **Cloudflare Pages**.

## Wdrożenie na GitHub Pages

1. Wypchnij zawartość projektu na gałąź `main` w repozytorium GitHub.
2. W repozytorium przejdź do **Settings → Pages**.
3. W sekcji **Build and deployment → Source** wybierz **GitHub Actions**.

Workflow `.github/workflows/deploy.yml` automatycznie zbuduje projekt (`npm run build`) i opublikuje katalog `dist/` (działa zarówno pod adresem `https://<user>.github.io/<repo>/`, jak i na własnej domenie).

## Lokalne uruchomienie

```bash
npm install
npm run dev
```

## Budowanie wersji produkcyjnej

```bash
npm run build
npm run preview
```
