# Portfolio — Terminal

Personal portfolio untuk profil Data Science / ML / Data Engineering, dibangun dengan Astro.
Tampilan mengikuti bahasa visual terminal/CLI: monospace, prompt `$`, heatmap kontribusi,
dan palet Gruvbox gelap.

> **Status konten: PLACEHOLDER.** Semua nama, angka, proyek, dan pengalaman berada di
> `src/data/site.ts` dan **bukan data nyata**. Ganti sebelum publikasi.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321 — HMR, perubahan file langsung ter-apply
npm run build    # output statis di dist/
npm run preview  # pratinjau hasil build
```

## Struktur

```
src/
├── data/site.ts            ← SEMUA konten (profil, chip, proyek, pengalaman, heatmap)
├── styles/
│   ├── fonts.css           ← JetBrains Mono (self-hosted)
│   ├── tokens.css          ← warna, tipe, spacing, motion
│   └── global.css          ← komponen terminal
├── layouts/BaseLayout.astro ← shell + script (jam WIB, tab filter, more)
├── components/
│   ├── Header.astro        ← 51 px fixed, brand + nav
│   ├── Footer.astro        ← jam WIB + top
│   ├── AsciiArt.astro      ← ASCII generatif (deterministik)
│   ├── Heatmap.astro       ← 53×7 sel dari data placeholder
│   ├── ProjectRow.astro    ← baris proyek
│   ├── ProjectWheel.astro  ← coverflow /work (spring + busur + blur)
│   ├── WheelCard.astro     ← mock terminal di kartu wheel
│   ├── StatsModal.astro    ← modal + equalizer
│   ├── EmailForm.astro     ← form email palsu (mailto)
│   └── SocialIcon.astro
└── pages/
    ├── index.astro         ← hero, heatmap, experience, projects, about, contact
    ├── work/index.astro
    ├── work/[slug].astro   ← studi kasus
    ├── about.astro
    └── contact.astro
```

## Mengubah konten

1. Buka `src/data/site.ts`.
2. `site` — nama, peran, tagline, email, sosial, chip, stats, heatmap.
3. `projects` — 4 studi kasus (`status` dipakai untuk filter tab).
4. `capabilities`, `experience`.
5. Ganti `site` di `astro.config.mjs` dan `public/favicon.svg`.

## Design tokens

| Kelompok | Lokasi | Contoh |
|---|---|---|
| Warna | `tokens.css` | `--bg #0d0e0f`, `--fg #d4be98`, `--term #b8c572` |
| Tipografi | `tokens.css` | JetBrains Mono 300–700, base 14 px |
| Layout | `tokens.css` | `--wrap 896px`, `--header-h 51px` |
| Motion | `tokens.css` | `--t-fast 150ms`, `--ease cubic-bezier(.4,0,.2,1)` |
| Shape | `tokens.css` | `--r-sm 2px`, `--r-md 4px` |

## Aksesibilitas & motion

- Skip link, `aria-current` pada nav, `aria-pressed` pada tab filter.
- Fokus keyboard terlihat (`:focus-visible`).
- `prefers-reduced-motion` mematikan seluruh animasi.
- Kontras: fg 11:1, dim 5,4:1.

## Dokumentasi

- `docs/website-analysis/09-terminal-spec.md` — spesifikasi desain aktif.
- `docs/website-analysis/03b-motion-and-shape.md` — analisis situs Gundam (arsip).
- `07-portfolio-proposal.md`, `08-pixel-spec.md` — desain editorial sebelumnya (arsip).
- `docs/preview/` — screenshot hasil build.

## Teknologi

Astro 7 · Tailwind CSS 4 · CSS custom properties · JetBrains Mono (self-hosted, 40 KB).
