# 09 — Terminal Spec

**Inspirasi:** https://www.heyamit.dev/
**Tanggal pengukuran:** 9 Desember 2026
**Status:** diterapkan penuh pada portfolio (semua halaman)

> Dokumen `07-portfolio-proposal.md` dan `08-pixel-spec.md` adalah arsip desain
> editorial sebelumnya (paper/rust/Manrope). Desain aktif sekarang mengikuti
> spesifikasi di bawah.

## 1. Fondasi

| Aspek | Nilai |
|---|---|
| Framework | Astro (static) |
| CSS | Tailwind v4 + token CSS |
| Font | JetBrains Mono 300–700 (self-hosted) |
| Base size | 14 px / 1,6 |
| Lebar konten | 896 px |
| Gutter | 24 px (16 px mobile) |
| Radius | 2 px / 4 px |
| Border | 1 px `#252729` |
| Transisi | 150 ms `cubic-bezier(.4,0,.2,1)` |

## 2. Warna (Gruvbox dark)

| Token | Nilai | Fungsi |
|---|---|---|
| `--bg` | `#0d0e0f` | Latar |
| `--fg` | `#d4be98` | Teks utama |
| `--card` | `#131415` | Panel |
| `--muted` | `#1a1c1e` | Latar hover |
| `--border` | `#252729` | Garis |
| `--dim` | `#928374` | Teks sekunder |
| `--term` | `#b8c572` | Prompt, aktif, hover |
| `--aqua` | `#8fc493` | Chip |
| `--blue` | `#88bfb3` | Chip |
| `--yellow` | `#e0b05e` | Ikon brand |
| `--orange` | `#f09658` | Chip |
| `--purple` | `#d3869b` | Chip |
| `--red` | `#ef7d6e` | Chip |

Kontras: `#d4be98` / `#0d0e0f` ≈ 11:1; `#928374` ≈ 5,4:1.

## 3. Komponen

| Komponen | Spesifikasi |
|---|---|
| Header | 51 px, fixed, bg 80% + blur, hairline bawah, brand hijau + `terminal-glow` |
| Hero | grid 300 px (ASCII) + teks; padding 96/24/64; h1 48/48 −1,2 px |
| Chip | 11 px, padding 2/8, border 1 px, radius 2, warna per teknologi |
| Social | 38×38, ikon 16 px, dim → fg |
| Stamp | rotate −16°, border `term/50`, hover → 0° dalam 300 ms |
| Prompt | `$` hijau, `cat` dim, nama file fg |
| Heatmap | 53×7 sel, 5 level hijau, kartu border radius 4 |
| Log | dot 6 px hijau, judul fg, meta dim |
| Row | chevron ›, judul, metrik kanan; hover seluruh baris jadi hijau |
| Card | border 1 px, radius 4, padding 24 |
| Email form | baris `to/from/subject` + body + `send →` |
| Footer | jam WIB live + `top ↑` |
| Modal stats | backdrop blur, kartu 380 px, equalizer 3 batang |

## 4. Motion

| Animasi | Nilai |
|---|---|
| fade-in | 0,4 s ease-out, `translateY(8px)`, delay 0 & 0,12 s |
| eq-1/2/3 | 1,1 / 1,35 / 0,95 s infinite, scaleY |
| blink | kursor 1,1 s steps(1) |
| Hover | 150 ms; stamp 300 ms |
| Scroll reveal | tidak ada |
| Reduced motion | semua animasi dimatikan |

## 5. Pemetaan dari desain lama

| Lama | Baru |
|---|---|
| Hero editorial + foto | Hero `~ whoami` + ASCII generatif |
| Section band 256 px | `$ cat <file>` |
| Rail kartu 320 px | Baris proyek ala `git log` + tab filter |
| Grid kapabilitas | `$ cat stack.log` |
| Console contact | `$ cat hire.me` |
| Meta footer | Jam WIB + top |

## 6. Data placeholder

- Heatmap: 371 nilai (53 minggu × 7 hari) di `site.ts`, bukan API.
- Stats: `3h 42m` / `21h 08m` — angka contoh.
- ASCII: dihitung saat build dari definisi segmen, deterministik.

## 7. Project wheel (/work)

| Parameter | Nilai |
|---|---|
| Stage | 1280 × 500 px |
| Kartu dasar | 624 × 352 (ukuran kartu fokus) |
| Skala | `0.5 + 0.5 × focus` → 0,5 samping, 1,0 tengah |
| Posisi | `x = 560·sin(0.6f)`, `y = 560·(1−cos 0.6f)·0.8` |
| Rotasi | `0.15 rad` per langkah (≈8,6°) |
| z-index | `100 − 8·|f|` |
| Animasi | **CSS transition** `transform 320ms cubic-bezier(0.22, 1, 0.36, 1)` |
| JS | hanya menghitung posisi akhir per seleksi — tidak ada loop rAF |
| Sudut kartu | kotak (tanpa `border-radius`) agar tidak ada mask per layer |
| Navigasi | klik kartu, `←` `→`, counter `01 / 04` |
| Mobile | < 860 px → daftar baris |

### Performa

- Animasi berjalan di compositor (CSS transition), bukan main thread.
- Tidak ada `filter`, tidak ada shade animasi, tidak ada tulis style per frame.
- `will-change: transform` hanya pada kartu yang terlihat.
- Lebar stage di-cache; saat resize transisi dimatikan sementara (`.no-anim`).
- Dev toolbar Astro dimatikan (`devToolbar.enabled: false`) — hanya berpengaruh di dev.

### Dev server

`server.host = true` + `strictPort`; handshake HMR WebSocket diverifikasi `101 Switching Protocols`.

## 8. Verifikasi

- 1440 / 768 / 390 tanpa overflow.
- Build 8 halaman.
- `prefers-reduced-motion` mematikan seluruh animasi.
