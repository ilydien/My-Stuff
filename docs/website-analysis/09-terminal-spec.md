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
| Hero | grid 300 px (ASCII) + teks; padding 96/24/64; h1 48/48 −1,2 px; baris `~ whoami` punya tombol kanan `? keybinds` tanpa kotak/border (`.keybind-trigger`, teks polos) untuk membuka dialog keybind |
| Keybind help | dialog modal terminal-style (`KeybindHelp.astro`, native `<dialog>`) daftar shortcut navigation/scroll/project/help semuanya dalam bahasa Inggris (tanpa baris arrow keybind); grup proyek berjudul `project` tanpa `(/work)`; dibuka dari tombol `? keybinds` di kanan `whoami` atau tombol `?` global, ditutup `Esc`/klik backdrop/tombol `esc`; fokus kembali ke elemen sebelumnya; scroll halaman dikunci; shortcut lain diabaikan saat dialog terbuka; tanpa gradasi (latar solid `--bg`), tanpa garis pemisah antar-section, border dialog 2 px |
| Chip | 11 px, padding 2/8, border 1 px, radius 2, warna per teknologi |
| Social | 38×38, ikon 16 px, dim → fg |
| Stamp | rotate −16°, border `term/50`, hover → 0° dalam 300 ms |
| Prompt | `$` hijau, `cat` dim, nama file fg |
| Heatmap | 53×7 sel, 5 level hijau, kartu border radius 4 |
| Log | dot 6 px hijau, judul fg, meta dim |
| Row | chevron ›, judul, metrik kanan; hover seluruh baris jadi hijau |
| Card | border 1 px, radius 4, padding 24 |
| Email form | baris `to/from/subject` (from & subject bisa diedit) + body contenteditable + `send`; kirim lewat FormSubmit AJAX ke email pemilik, fallback `mailto:` bila gagal |

## 4. Motion

| Animasi | **rAF spring teredam kritis** (`ω = 2π/0,34 ≈ 18,5 rad/s`, sub-step 1/120 s, velocity terbawa antar target) — mulai dari kecepatan 0, berhenti ~0,53 s, tanpa overshoot. Kartu dirender dari `u = (i − pos) mod 5`. `prefers-reduced-motion` → langsung `pos = target` |
|---|---|
| fade-in | 0,4 s ease-out, `translateY(8px)`, delay 0 & 0,12 s |
| blink | kursor 1,1 s steps(1) |
| typewriter judul | `dien` ⇄ `ilydien`, loop — **judul hero**: 90 ms/char, tahan 2,6 dtk (hapus 72 ms); **brand header**: 65 ms/char, tahan 2,0 dtk (hapus 52 ms) |
| typewriter deskripsi | tagline, 12 ms/char, sekali (tidak loop) |
| typewriter judul halaman | loop dengan timing berbeda per halaman (tidak menyamai hero/brand 90 ms / 2,6 dtk): `project` ⇄ `sum stuff that i build` (55 ms/char, tahan 2,2 dtk), `diary` ⇄ `just dump my thoughts` (75 ms/char, tahan 1,7 dtk), `contact` ⇄ `hit me up twin` (60 ms/char, tahan 3,0 dtk); hapus = 0,8×speed, kursor `.cursor` berkedip; reduced-motion → teks penuh langsung |
| Intro CMatrix | hanya di homepage `/` saat pertama dibuka per sesi (`sessionStorage["cmatrix-intro"]`), dan diputar ulang setiap reload (`Navigation Timing type === "reload"`; reload di halaman lain diarahkan ke `/`): hujan karakter hijau di **DOM** (bukan canvas) berupa `.cm-base-layer` dense statis (satu elemen, opacity 0,35, fade 600 ms) + `.cm-trails` (kolom `.cm-col` grup 3 glyph, 2–3 aliran per glyph, ekor acak 4–26 sel, kecepatan 10–32 sel/dtk, update ±48 ms saat hujan); transisi 1600 ms: `.cm-backdrop` fade 1100 ms (`will-change: opacity`), trail tetap hidup dengan staggered live (posisi drop maju tiap ±48 ms, render teks hanya 12 kolom bergiliran per tick sehingga semua kolom refresh ±240 ms), `.cm-trails` di-clip `clip-path: polygon(...)` — **semua kolom mulai wipe turun bersamaan** dengan durasi acak `colDur = 0,42–0,58` per kolom (`y = smooth(p/colDur)×tinggi`, selesai ≤928 ms) sehingga tiap trail tersapu satu per satu dengan tepi acak, tanpa urutan kiri→kanan; DOM scramble hijau `.cm-random` resolve per chunk (maks 6 langkah/node) mulai saat wipe berjalan: `max(0, inverseSmoothstep(posisi)×0,5 − 0,04)`, chunk disebar sepanjang jendela 0,48: `at = start + ((i+0,5)/K)×0,48 ± 0,3/K×0,48`, node 1-chunk resolve di tengah jendela; elemen bawah selesai ±1.536 ms (setelah wipe ±928 ms); glyph unresolved di-refresh bergiliran ±8 node/tick sampai p<0,98 agar tetap berjalan; prepare/apply scramble 60/450 ms; typewriter via `cmatrix:revealed`; tidak bisa di-skip; reduced-motion/JS mati/storage diblokir → lewati |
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
- Aktivitas GitHub: `$ cat contribution.md` di homepage melacak **seluruh commit
  publik** lewat GitHub Search Commits API (`author:{login}`) di
  `scripts/fetch-activity.mjs` → `src/data/activity.json`, cache 12 jam. Dua
  tab di kanan header: `personal / contribute` — `personal` = repo milik login
  sendiri, `contribute` = repo orang lain. Tiap tab menampilkan 5 baris terbaru
  (tanpa tombol more). Baris: repo · sha pendek ·
  pesan commit · waktu relatif; klik membuka halaman commit di GitHub. Batasan
  API: hanya default branch, repo publik, maksimal 1000 commit. Tanpa data →
  blok disembunyikan.
- Stats: `3h 42m` / `21h 08m` — angka contoh.
- ASCII: dihitung saat build dari definisi segmen, deterministik.

## 7. Project wheel (/work)

| Parameter | Nilai |
|---|---|
| Stage | full-bleed selebar viewport, tinggi 430 px (detail panel di bawah) |
| Kartu dasar | 520 × 293 px (tanpa `border-radius`), tanpa bar judul/tiga titik & tanpa baris log terminal — kartu hanya menampilkan metrik besar `.term-metric` (tanpa nomor indeks) |
| Skala | `1,06 / 0,80 / 0,72` (tengah / samping / luar) — dianimasikan lewat CSS transition `transform` **380 ms** `var(--wheel-ease)` (kurva sampling spring) sehingga berjalan di compositor (OMTA), seirama dengan gerak posisi |
| Rotasi | **0°** — kartu selalu horizontal (kemiringan ala coverflow dihapus) |
| Posisi x | `unit = min(1, stageW/1440)`; `x = sign·(340,5·\|f\| − 5,5·\|f\|³)·unit` → 0 · ±335 · ±637 (tidak melar di layar lebar) |
| Posisi y | `y = (37·\|f\| + 9·f²)·unit` → 0 · 46 · 110 |
| Kedalaman | `.wheel-dimmer` (solid `--bg`) → opacity 0 · 0,24 · 0,48, transisi 360 ms mengikuti gerak; kartu tetap `opacity: 1` (tidak transparan); border kartu dasar transparan — tidak ada outline di kartu selain kartu tengah; blur hanya pada layer latar `.term-bg` (berisi gambar/gradasi, `inset: -4px`): kartu tidak terpilih `:not([aria-selected="true"]) .term-bg` memakai `filter: blur(2px)`, kartu tengah `filter: none` dengan transisi `filter 380 ms var(--wheel-ease)`; teks `.term-metric` di `.term-body` tetap tajam |
| Blur | kedalaman statis pada isi `.term`: 0 · 0,30 · 1,20 px, ditambah **motion blur 0,6 px** selama kartu bergerak (transisi `filter` 90 ms) |
| z-index | `100 − 10·\|f\|` |
| Animasi | Posisi: rAF spring teredam kritis (`ω = 2π/0,34 ≈ 18,5 rad/s`, sub-step 1/120 s) menulis `translate` tiap frame. Skala & halo: CSS transition 380 ms dengan `--wheel-ease` = sampling `1 − (1 + ωt)·e^(−ωt)` ternormalisasi (0, 0.049 5%, …, 1) agar zoom selesai seirama dengan geser |
| Intro | **Tidak ada animasi masuk** — halaman langsung menampilkan proyek 01 di posisi final (tanpa fade, slide, ketik, maupun gulir) |
| Inisialisasi | `no-anim` dipasang di **stage** dan berlaku ke kartu (`.wheel-stage.no-anim .wheel-card`), dilepas 20 ms setelah layout pertama — tanpa animasi "meledak dari tengah" saat halaman dibuka |
| Loop kontinu | Offset bertanda `d` (`u<=n/2 ? u : u-n`): `0` depan · `+1/+2` kanan dekat/jauh · `-1/-2` kiri dekat/jauh; `|d|>2` melanjutkan lintasan keluar sambil fade lalu `opacity 0`. Segmen `2→3` ("belakang"): 22% awal/akhir (`t < 0,22` / `t > 0,78`) kartu melanjutkan garis slot terluar dengan kecepatan sama seperti segmen depan (302 px/u) sambil fade smoothstep ke arah luar (sampai x ±703, y 124); bagian tengah `t 0,22–0,78` opacity 0 dan menyapu di bawah stage (`y` maks ≈ 644, ter-clip) — kecepatan kartu terluar sinkron dengan roda |
| Langkah scroll | ambang 24 px, jeda 90 ms; tiap langkah `target ± 1` — akumulasi cepat membuat roda terus berputar tanpa henti |
| Langkah jauh | klik/kartu berjarak > 1 memakai `d` terpendek (−2..+2): `target += d` dan panel langsung berganti ke proyek yang diklik; loop meng-ease posisi ke target |
| Feather | hanya overlay bawah 10%; tepi kiri/kanan mengandalkan clipping viewport (sama seperti referensi) |
| Halo & outline | Halo `box-shadow: 0 0 40px 22px var(--bg)` di `.wheel-card::before` dan outline 1 px (`--fg` 45%) hanya di `.wheel-card::after` kartu terpilih; kartu lain `border-color: transparent` (tanpa outline); outline fade-in bersamaan zoom (`opacity 380 ms var(--wheel-ease)`), fade-out 240 ms saat keluar tengah |
| Teks metrik kartu | `.term-metric` (judul singkat di kartu wheel) 22 px (18 px di ≤1100 px) — `opacity: 0` saat kartu `aria-selected="true"`, transisi `opacity 380 ms var(--wheel-ease)`; **alignment mengikuti sisi**: `data-side="right"` → `text-align: right`, `data-side="left"` → `text-align: left` (dihitung dari `u < 2,5`) |
| Gambar kartu wheel | bila proyek punya `image`: `.term--image` + `.term-img` full-bleed `object-fit: cover` `object-position: center top`; kartu samping memakai scrim gradasi gelap di bawah judul singkat, kartu tengah (`aria-selected="true"`) tanpa scrim/teks sehingga screenshot bersih dengan outline + halo; klik kartu terpilih yang punya gambar (`cursor: zoom-in`, `.wheel-card--image`) membuka dialog preview gambar (native `<dialog>` bergaya dialog keybind: border 2px, latar solid `--bg`, hanya gambar tanpa header/judul/prompt/tombol `esc`; tutup via `Esc`/klik backdrop; `aria-label` proyek + "screenshot"; fokus kembali ke kartu; scroll dikunci; shortcut lain diabaikan selama terbuka) |
| Navigasi | klik kartu, scroll roda mouse/trackpad (tanpa batas, dua arah); counter `01 / 05` di kanan atas |
| Detail | di bawah wheel: judul, baris stack + ikon GitHub di sampingnya (link repo proyek bila `repo` diisi; fallback profil GitHub), kotak deskripsi + metrik |
| Jumlah kartu | 5 proyek aktif (`hidden: true` menyembunyikan ESP32 ClockStation, DXY Volatility, dan Gold Prediction tanpa menghapus data); 5 tampil sekaligus (1 tengah + 2 kiri + 2 kanan), kartu lain di luar slot tepi (fade keluar/masuk 0,5 slot, `opacity 0` & `pointer-events: none`) |
| Mode tampilan | toggle wheel/grid di kanan atas, tersimpan di `localStorage` (`work-view`); shortcut halaman project: `g` = grid, `f` = wheel/film (diabaikan saat mengetik atau dengan modifier) |
| Mobile | < 860 px → grid satu kolom, toggle & counter disembunyikan |
| Vim motions | `h` / `l` = proyek sebelumnya / berikutnya; **ditahan = bergulir terus** (langkah pertama langsung, lalu tiap 260 ms setelah jeda 250 ms, berhenti saat keyup/blur/tab tersembunyi); `j` / `k` = scroll halaman turun / naik 90 px (halus; `instant` saat reduced-motion); `gg` (dua kali `g` dalam 300 ms) = smooth scroll ke paling atas, `Shift+G` = smooth scroll ke paling bawah (`instant` saat reduced-motion), global; di `/work` single `g` ditunda 350 ms agar `gg` tidak ikut mengganti mode ke grid; `?` = buka/tutup dialog daftar keybind, `Esc` = tutup. Diabaikan saat fokus di input/textarea/contenteditable |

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

- Saat wheel berputar (rAF): hanya properti `translate` (posisi kontinu; tidak memicu raster ulang) + `opacity` saat kartu menyeberang belakang; **skala** diatur sekali per langkah dan dianimasikan CSS transition `transform` di compositor; dimmer per bucket 0,5 slot dengan transisi opacity 160 ms.
  belakang). Dimmer ditulis hanya saat bucket 0,5 slot berubah, dianimasikan
  `transition: opacity 160 ms linear` di layer sendiri (`will-change: opacity`).
- Border kartu & halo `box-shadow` hanya diterapkan saat wheel diam (settle), tanpa
  transisi — tidak ada repaint kartu selama berputar.
- Tidak ada `filter: blur` sama sekali — kedalaman dari skala, posisi, border, dimmer.
- Tidak ada `backdrop-filter` di mana pun; tidak ada `text-shadow` glow.
- `will-change: transform, opacity` hanya pada kartu.
- Loop rAF berhenti sendiri saat `pos` mencapai `target` (tidak ada animasi idle).
- Lebar stage di-cache; saat resize transisi dimatikan sementara (`.no-anim`).
- Dev toolbar Astro dimatikan (`devToolbar.enabled: false`) — hanya berpengaruh di dev.

### Halaman /work

- Page head bergaya diary: `$ ls projects/` + judul `project` (tanpa deskripsi).
- Toggle wheel/grid dan counter `01 / 05` diletakkan sejajar judul di sisi kanan.
- Tombol ganti tampilan: ikon grid (mode wheel) / ikon wheel (mode grid), persist di `localStorage`; shortcut `g` → grid, `f` → wheel/film.
- Mode grid: 2 kolom (desktop), kartu berisi slot media 220px (gambar proyek bila field `image` diisi; `object-fit: cover`, `object-position: center top`; kosong bila tidak ada — OntoRAG memakai `/projects/ontorag-career.png`, RuneTerraG memakai `/projects/runeterrag.webp`, Panenku memakai `/projects/panenku.webp`, WMATA Late Bus memakai `/projects/late-bus.webp`, WadiDAW Studio memakai `/projects/wadidaw-studio.webp`), judul lengkap, deskripsi, stack, metrik; `.work-view` mode grid memakai `padding: 48px clamp(32px, 6vw, 88px) 64px` sehingga jarak judul→kartu ±80px dan padding kiri/kanan simetris.

### Halaman diary

- Detail diary memakai header `.diary-head`: prompt `$ cat diary/<file>.md`, lalu `<time class="diary-date">` 12 px di atas judul `.page-title` 30 px.
- Isi artikel memakai `<article class="diary-article"><div class="prose">` **tanpa kotak card**, mengikuti ritme artikel referensi: paragraf 15 px / line-height 1,75 / margin 20 px; `h2` 24 px / 32 px weight 600 warna `--term` margin 40/16; `h3` 18 px / 28 px weight 600 warna `--term` margin 32/12; `h4` 15 px weight 600.
- Dukungan konten: `figure` + `figcaption` (gambar lebar penuh, border 1 px, radius 4 px, caption 11 px centered), `.figure-placeholder` (kotak dashed `aspect-ratio: 16/9`, latar `--card`, label `tempat gambar` untuk template), `.figure-grid` 2 kolom (stack 1 kolom ≤640 px), `blockquote`/callout (padding 20/24 px, border kiri 2 px `--term`, latar `--term` 6%, teks 14 px italic), link `--term` underline, inline `code` ber-border.
- `about-me` tidak lagi menampilkan blok `stack.log` / `experience.log`; isinya murni artikel editorial.
- `DiaryTree` tetap di kanan luar kolom konten dan otomatis membaca `h2`/`h3`/`h4`/`[data-toc]`.
- Template diary baru: `src/pages/diary/_template.astro` — prefix `_` diabaikan router Astro sehingga **tidak ikut build/tampil di web**; berisi header/tanggal, sub-bab `h2`/`h3`, figure dengan `.figure-placeholder` (1 gambar & grid 2 gambar), dua block `blockquote`, list, komentar langkah menyalin ke `<slug>.astro`, menambah entri di `diary/index.astro`, dan menyimpan gambar di `public/diary/`.

### Dev server

`server.host = true` + `strictPort`; handshake HMR WebSocket diverifikasi `101 Switching Protocols`.

## 8. Verifikasi

- 1440 / 768 / 390 tanpa overflow.
- Build 8 halaman.
- `prefers-reduced-motion` mematikan seluruh animasi; typewriter langsung menampilkan teks penuh.
- Teks typewriter ada di HTML (SSR) dan disembunyikan lewat kelas `.js` sampai script siap, jadi tidak ada flash teks penuh; tinggi deskripsi dikunci (`min-height`) agar konten di bawah tidak melompat.
