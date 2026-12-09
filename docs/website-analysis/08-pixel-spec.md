# 08 — Spesifikasi Paritas Komponen (T2: geometri + tipografi)

**Referensi:** https://en.gundam-official.com/
**Viewport acuan:** 1440 × 900
**Tanggal pengukuran:** 22 November 2026
**Toleransi:** ±1 px untuk posisi/ukuran; nilai CSS (font-size, line-height, letter-spacing, padding) harus sama persis.

> Metode: `getBoundingClientRect()` + `getComputedStyle()` lewat Playwright (Firefox), lalu nilai yang sama diukur pada portfolio. Kolom **Status** diisi setelah implementasi.

## 1. Header

| Properti | Referensi | Portfolio | Status |
|---|---|---|---|
| Tinggi total | 92 px (ticker 34 + bar 58) | 92 px (satu bar) | ⚠️ ticker tidak dibuat (T3) |
| Border bawah | 1 px | 1 px | ✅ |
| Posisi | fixed | fixed | ✅ |
| Nav item | 16 px JetBrains Mono, ls −0,48, y 55 | 11 px JBM, ls 0,16em | ⚠️ skala label belum disamakan |
| Latar | putih solid | putih solid | ✅ |

## 2. Section band

| Properti | Referensi | Portfolio | Status |
|---|---|---|---|
| Tinggi | 256 px | 256 px | ✅ |
| Padding kiri | 60 px | 60 px | ✅ |
| Padding atas | 40 px | 40 px | ✅ |
| Padding bawah | 60 px | 60 px | ✅ |
| Split kolom | 1080 / 360 (75 / 25 %) | 1080 / 360 | ✅ |
| Garis pembagi | 1 px di x = 1080 | x = 1080 | ✅ |
| Judul | Manrope 600, 80/96, ls −2,4 | Manrope 600, 80/96, ls −2,4 | ✅ |
| Deskripsi | Inter 500, 16/23,2, ls −0,32, lebar 239 | sama, x = 1141 | ✅ |
| Border bawah | 1 px, full-bleed | 1 px, full-bleed | ✅ |

## 3. Rail kartu proyek

| Properti | Referensi | Portfolio | Status |
|---|---|---|---|
| Lebar kartu | 320 px | 320 px | ✅ |
| Posisi kartu | 0 / 320 / 640 / 960 / 1280 | sama | ✅ |
| Padding kartu | 55 / 55 / 70 | 55 / 55 / 70 | ✅ |
| Media | 209 × 295 px, di x +55 | 209 × 295 | ✅ |
| Judul | 20/24, weight 600, ls −0,4 | sama, Manrope | ✅ |
| Meta | JetBrains Mono 14, ls −0,42, `#666` | sama | ✅ |
| Jarak media→judul | 29 px | 29 px | ✅ |
| Jarak judul→meta | 21 px | 21 px | ✅ |
| Divider antar kartu | 1 px di 320/640/960 | sama | ✅ |
| Tinggi kartu | 753 px (konten 5 baris) | ±556 px (judul 2–3 baris) | ⚠️ content-driven |
| Tombol panah | 48 × 48 | 48 × 48 | ✅ |

## 4. Kartu ke-5 (arsip)

Referensi menampilkan 4,5 kartu. Portfolio hanya punya 4 proyek, jadi slot ke-5 diisi kartu arsip 320 px (panel `paper-2` + label "Arsip" + "Semua proyek") yang juga berfungsi sebagai petunjuk geser.

## 5. Deviasi yang disepakati

1. **Ticker berita** (34 px) tidak dibuat — bagian dari T3.
2. **Header** tetap satu bar 92 px tanpa ticker.
3. **Identitas** (warna, logo, artwork, favicon) tetap milik portfolio; hanya geometri dan skala huruf yang mengikuti referensi.
4. **Hero** tidak dibangun ulang mengikuti komposisi referensi (poster + counter + kontrol).
5. **Tinggi kartu** mengikuti konten; memaksakan 753 px akan menyisakan ruang kosong besar karena judul kita lebih pendek.
6. **Nav item** masih memakai skala label portfolio (11 px) — menyamakan ke 16 px akan mengubah tampilan header secara menyeluruh dan belum termasuk T2.

## 6. Cara verifikasi ulang

```bash
npm run dev           # http://localhost:4321
npm run build         # cek hasil produksi
```

Ukur dengan `getBoundingClientRect()` pada:

```
.site-header
.section-band / .band-title / .band-desc
.rail-item → .rail-media / .rail-title / .rail-meta
.rail-btn
```

Nilai acuan ada di tabel 1–3. Selisih > 1 px berarti regresi.
