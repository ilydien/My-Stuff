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

## 4. Motion

| Animasi | **rAF loop kontinu**: posisi `pos` (float) mendekat ke `target` dengan smoothing eksponensial (`1 − e^(−dt/0,11)`), tiap kartu dirender dari `u = (i − pos) mod 5` → transform, z-index, opacity, dimmer, blur. Tidak ada CSS transition pada transform dan tidak ada lompatan/teleport. `prefers-reduced-motion` → langsung `pos = target` |
|---|---|
| fade-in | 0,4 s ease-out, `translateY(8px)`, delay 0 & 0,12 s |
| blink | kursor 1,1 s steps(1) |
| typewriter judul | `dien` ⇄ `ilydien`, 90 ms/char, hapus 72 ms, tahan 2,6 s, loop |
| typewriter deskripsi | tagline, 12 ms/char, sekali (tidak loop) |
| typewriter judul halaman | `project` / `diary` / `contact`: 65 ms/char, sekali (tidak loop) + kursor `.cursor` berkedip; reduced-motion → teks penuh langsung |
| Hover | 150 ms; stamp 300 ms |
| Scroll reveal | tidak ada |
| Reduced motion | semua animasi dimatikan |

## 5. Pemetaan dari desain lama

| Lama | Baru |
|---|---|
| Hero editorial + foto | Hero `~ whoami` + ASCII generatif |
| Section band 256 px | `$ cat <file>` |
| Rail kartu 320 px | Dihapus dari homepage; daftar proyek hanya di `/work` |
| Grid kapabilitas | `$ cat stack.log` |
| Console contact | `$ cat hire.me` |
| Footer | dihapus — halaman berakhir di section terakhir |

Homepage kini berakhir di `$ cat contribution.md`; `why-hire-me.md` dan `hire.me`
dipindah ke `/contact` (urutannya: `$ cd contact/`, `$ cat why-hire-me.md`,
`$ cat hire.me`).

## 6. Data placeholder

- Heatmap: diambil dari GitHub GraphQL saat build (`scripts/fetch-contributions.mjs`),
  disimpan di `src/data/contributions.json`, cache 12 jam. Tanpa token → data
  terakhir/placeholder dengan penanda `· demo`.
- Aktivitas GitHub: `$ cat contribution.md` di homepage menampilkan 5 push terbaru
  repo publik (non-fork) dari `scripts/fetch-activity.mjs` →
  `src/data/activity.json`, cache 12 jam. Isi baris: repo, branch, pesan commit
  terakhir, waktu relatif (dihitung di browser). Tanpa data → blok disembunyikan.
- Stats: `3h 42m` / `21h 08m` — angka contoh.
- ASCII: dihitung saat build dari definisi segmen, deterministik.

## 7. Project wheel (/work)

| Parameter | Nilai |
|---|---|
| Stage | full-bleed selebar viewport, tinggi 430 px (detail panel di bawah) |
| Kartu dasar | 520 × 293 px (tanpa `border-radius`) |
| Skala | `1,12 − 0,685·\|f\| + 0,205·f²` → 1,12 tengah · 0,64 mid · 0,56 jauh (kartu tengah sengaja lebih besar agar menumpuk seperti referensi) |
| Rotasi | **0°** — kartu selalu horizontal (kemiringan ala coverflow dihapus) |
| Posisi x | `unit = min(1, stageW/1440)`; `x = sign·(340,5·\|f\| − 5,5·\|f\|³)·unit` → 0 · ±335 · ±637 (tidak melar di layar lebar) |
| Posisi y | `y = (37·\|f\| + 9·f²)·unit` → 0 · 46 · 110 |
| Kedalaman | `.wheel-dimmer` (solid `--bg`) → opacity 0 · 0,24 · 0,48, transisi 360 ms mengikuti gerak; kartu tetap `opacity: 1` (tidak transparan); border ikut diredupkan karena overlay tidak menutup border |
| Blur | kedalaman statis pada isi `.term`: 0 · 0,30 · 1,20 px, ditambah **motion blur 0,6 px** selama kartu bergerak (transisi `filter` 90 ms) |
| z-index | `100 − 10·\|f\|` |
| Animasi | CSS transition `transform 360 ms` dengan `--wheel-ease: linear(0, 0.24 14%, 0.55 28%, 0.74 42%, 0.88 56%, 0.95 69%, 0.98 83%, 1)` — bentuk kurva pegas referensi (`ω = 2π/0,34 ≈ 18,5 rad/s`), dipadatkan ke 360 ms |
| Intro | **Tidak ada animasi masuk** — halaman langsung menampilkan proyek 01 di posisi final (tanpa fade, slide, ketik, maupun gulir) |
| Inisialisasi | `no-anim` dipasang di **stage** dan berlaku ke kartu (`.wheel-stage.no-anim .wheel-card`), dilepas 20 ms setelah layout pertama — tanpa animasi "meledak dari tengah" saat halaman dibuka |
| Loop kontinu | 5 slot pada satu loop: `0` depan · `1` kanan-1 · `2` kanan-2 · `3` kiri-2 · `4` kiri-1. Segmen `2→3` ("belakang"): kartu turun ke bawah stage (`y + 540·sin(πt)`) sambil memudar (`opacity = max(0, 1 − 5·sin(πt))`) lalu naik ke sisi lain — infinite tanpa memindahkan kartu |
| Langkah scroll | ambang 24 px, jeda 90 ms; tiap langkah `target ± 1` — akumulasi cepat membuat roda terus berputar tanpa henti |
| Langkah jauh | klik/kartu berjarak > 1 memakai `d` terpendek (−2..+2): `target += d` dan panel langsung berganti ke proyek yang diklik; loop meng-ease posisi ke target |
| Feather | hanya overlay bawah 10%; tepi kiri/kanan mengandalkan clipping viewport (sama seperti referensi) |
| Halo | `box-shadow: 0 0 40px 22px var(--bg)` pada kartu aktif, **hanya saat kartu diam** (`:not(.is-moving)`) agar tidak ikut melompat saat animasi |
| Navigasi | klik kartu, `←` `→`, scroll roda mouse/trackpad (tanpa batas, dua arah); counter `01 / 05` di kanan atas |
| Detail | di bawah wheel: judul, stack, kotak deskripsi + metrik |
| Jumlah kartu | 5 proyek (1 tengah + 2 kiri + 2 kanan, kartu terluar terpotong tepi viewport) |
| Mode tampilan | toggle wheel/grid di kanan atas, tersimpan di `localStorage` (`work-view`) |
| Mobile | < 860 px → grid satu kolom, toggle & counter disembunyikan |
| Vim motions | `h` / `l` = proyek sebelumnya / berikutnya (`←` / `→` tetap jalan; hanya saat wheel terlihat, repeat diabaikan); `j` / `k` = scroll halaman turun / naik 90 px (halus; `instant` saat reduced-motion). Diabaikan saat fokus di input/textarea/contenteditable |

### Catatan penyelarasan dengan referensi

Geometri diambil dari pengukuran langsung `heyamit.dev/projects` pada 1440×900
(kartu referensi 460 px: skala 1,20 / 0,63 / 0,61 / 0,58, rotasi 0° / 9° / 17° / 26°,
offset x 0 / 296 / 564 / 783, offset y 0 / 45 / 174 / 378). Nilai kita diskalakan
terhadap lebar kartu 520 px dan tinggi stage 400 px, **kecuali rotasi: sengaja 0°**
sesuai permintaan agar kartu horizontal.

Perbedaan penting dari versi sebelumnya:

1. **Kartu tidak lagi transparan** — `opacity` kartu selalu 1, kedalaman lewat overlay gelap.
2. **Tidak ada kartu yang meluncur menyeberangi layar** — perpindahan sisi (wrap) diskontinu
   di tepi. Inilah sumber kesan "sliding" pada versi lama.
3. **Kedalaman memakai blur bertingkat** seperti referensi, bukan hanya skala.
4. **Kurva animasi direkam dari referensi** per frame: 33% jarak di 10% waktu, 69% di 28%,
   89% di 42%, 95% di 55%, selesai ~640 ms — tanpa overshoot.
5. **Kartu yang menyeberang sisi tidak memudar**; ia tenggelam di bawah stage lalu naik lagi
   dari sisi seberang, sehingga tidak ada kedipan/hilang di tengah animasi.

### Performa

- Saat wheel berputar (rAF): hanya `transform` dan `opacity` yang ditulis per kartu
  (properti compositor). Kedalaman — `filter` blur, dimmer, border, `z-index` —
  ditulis hanya saat berubah dan dibulatkan per 0,5 slot (terukur: 3 frame dari
  117 saat satu langkah scroll, vs tiap frame sebelumnya).
- Kartu depan `filter: none` (tanpa blur 0); blur kedalaman hanya untuk kartu samping/belakang.
- Tidak ada `backdrop-filter` di mana pun (header memakai latar `--bg` 92% solid);
  tidak ada `text-shadow` glow.
- `will-change: transform, opacity` hanya pada kartu.
- Loop rAF berhenti sendiri saat `pos` mencapai `target` (tidak ada animasi idle).
- Lebar stage di-cache; saat resize transisi dimatikan sementara (`.no-anim`).
- Dev toolbar Astro dimatikan (`devToolbar.enabled: false`) — hanya berpengaruh di dev.

### Halaman /work

- Page head bergaya diary: `$ ls projects/` + judul `project` (tanpa deskripsi).
- Toggle wheel/grid dan counter `01 / 05` diletakkan sejajar judul di sisi kanan.
- Tombol ganti tampilan: ikon grid (mode wheel) / ikon wheel (mode grid), persist di `localStorage`.
- Mode grid: 2 kolom (desktop), kartu berisi mock terminal, judul, deskripsi, stack, metrik.

### Dev server

`server.host = true` + `strictPort`; handshake HMR WebSocket diverifikasi `101 Switching Protocols`.

## 8. Verifikasi

- 1440 / 768 / 390 tanpa overflow.
- Build 8 halaman.
- `prefers-reduced-motion` mematikan seluruh animasi; typewriter langsung menampilkan teks penuh.
- Teks typewriter ada di HTML (SSR) dan disembunyikan lewat kelas `.js` sampai script siap, jadi tidak ada flash teks penuh; tinggi deskripsi dikunci (`min-height`) agar konten di bawah tidak melompat.
