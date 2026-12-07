# Mały Katechizm — PWA do nauki modlitw i prawd wiary

Aplikacja edukacyjna dla dzieci i rodziców (katechetów) z trybem podświetlania tekstu, zakrywaniem słów (pamięciówką), 4 grami interaktywnymi oraz możliwością instalacji na telefonie i pracy **w pełni offline** (PWA).

Docelowy adres publikacji: **https://krzjur-oss.github.io/maly-katechizm/**

## Publikacja na GitHub Pages przez GitHub Actions

1. Utwórz repozytorium o nazwie **`maly-katechizm`** na koncie `krzjur-oss` i wgraj wszystkie pliki projektu na gałąź `main` (lub `master`).
2. W repozytorium na GitHubie wejdź w **Settings → Pages**.
3. W sekcji **Build and deployment → Source** wybierz **GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` automatycznie zbuduje aplikację z bazową ścieżką `/maly-katechizm/`, wygeneruje Service Worker (`sw.js`) i manifest PWA (`manifest.webmanifest`) oraz opublikuje stronę pod adresem `https://krzjur-oss.github.io/maly-katechizm/`.

## Praca lokalna

```bash
npm install
npm run dev
```

Aby zbudować wersję produkcyjną pod ścieżkę GitHub Pages:

```bash
VITE_BASE_PATH=/maly-katechizm/ npm run build
```
