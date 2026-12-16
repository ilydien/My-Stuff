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
├── layouts/BaseLayout.astro ← shell + script (typewriter, more)
├── components/
│   ├── Header.astro        ← 51 px fixed, brand + nav
│   ├── AsciiArt.astro      ← ASCII generatif (deterministik)
│   ├── CmatrixIntro.astro  ← intro hujan karakter DOM (baris) saat kunjungan pertama
│   ├── Heatmap.astro       ← 53×7 sel dari data placeholder
│   ├── ProjectWheel.astro  ← coverflow /work (spring + busur + blur)
│   ├── WheelCard.astro     ← mock terminal di kartu wheel
│   ├── EmailForm.astro     ← form email editabel (FormSubmit + fallback mailto)
│   └── SocialIcon.astro
└── pages/
    ├── index.astro          ← hero, heatmap, experience, contribution, contact
    ├── work/index.astro     ← wheel / grid
    ├── diary/index.astro    ← daftar catatan
    ├── diary/about-me.astro ← post "about me" (placeholder)
    └── contact.astro
```

## Mengubah konten

1. Buka `src/data/site.ts`.
2. `site` — nama, peran, tagline, email, sosial, chip, stats, heatmap.
3. `projects` — 5 proyek (dipakai wheel & grid di `/work`).
4. `capabilities`, `experience`.
5. Ganti `site` di `astro.config.mjs` dan `public/favicon.svg`.

## Heatmap kontribusi GitHub

Heatmap di homepage memakai data asli dari GitHub GraphQL saat build.

1. Salin `.env.example` menjadi `.env`, isi:
   ```
   GITHUB_LOGIN=username-kamu
   GITHUB_TOKEN=ghp_xxxxxxxx
   ```
   Token classic **tanpa scope** sudah cukup untuk kontribusi publik.
2. Jalankan:
   ```bash
   npm run sync:contributions   # ambil data, cache 12 jam
   npm run build                # prebuild juga memanggil skrip ini
   ```

Tanpa token, skrip dilewati dan `src/data/contributions.json` yang ada tetap
dipakai (default: data placeholder, ditandai `· demo` di UI).

## Aktivitas GitHub (`contribution.md`)

Blok `$ cat contribution.md` di homepage melacak seluruh commit publik lewat
Search Commits API (`author:{login}`), dibagi dua tab `personal / contribute`:
repo milik sendiri vs repo orang lain. Tiap tab menampilkan 5 baris terbaru
(repo · sha pendek · pesan commit · waktu relatif). Hanya default branch &
repo publik, maksimal 1000 commit.

1. Pakai kredensial `.env` yang sama dengan heatmap.
2. Jalankan:
   ```bash
   npm run sync:activity   # ambil data, cache 12 jam
   npm run build           # prebuild memanggil skrip ini juga
   ```

Output: `src/data/activity.json`. Kalau token kosong atau request gagal, file lama
tetap dipakai; kalau isinya kosong, blok di homepage disembunyikan.

## Design tokens

| Kelompok | Lokasi | Contoh |
|---|---|---|
| Warna | `tokens.css` | `--bg #0d0e0f`, `--fg #d4be98`, `--term #b8c572` |
| Tipografi | `tokens.css` | JetBrains Mono 300–700, base 14 px |
| Layout | `tokens.css` | `--wrap 896px`, `--header-h 51px` |
| Motion | `tokens.css` | `--t-fast 150ms`, `--ease cubic-bezier(.4,0,.2,1)` |
| Shape | `tokens.css` | `--r-sm 2px`, `--r-md 4px` |

## Aksesibilitas & motion

- Skip link dan `aria-current` pada nav.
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
