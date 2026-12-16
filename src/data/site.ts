import contributionsJson from "./contributions.json";
import activityJson from "./activity.json";

/**
 * Kalender kontribusi GitHub — hasil scripts/fetch-contributions.mjs.
 * Sebelum token diisi, file JSON berisi data placeholder.
 */
export const contributions = contributionsJson as unknown as {
  source: "github" | "placeholder";
  login: string;
  updatedAt: string;
  total: number;
  weeks: { date: string | null; count: number; level: number }[][];
};

/**
 * Commit publik dari GitHub — hasil scripts/fetch-activity.mjs (Search Commits API).
 * `personal` = repo milik login sendiri; `contribute` = repo orang lain.
 */
export type ActivityCommit = {
  repo: string;
  sha: string;
  message: string;
  date: string;
};

export const activity = activityJson as unknown as {
  source: "github" | "placeholder";
  login: string;
  updatedAt: string;
  total: number;
  personal: ActivityCommit[];
  contribute: ActivityCommit[];
};

/**
 * SINGLE SOURCE OF TRUTH — ganti isi file ini untuk mengubah seluruh konten situs.
 * Semua nilai di bawah adalah PLACEHOLDER. Tidak ada data nyata di sini.
 */

export const site = {
  name: "Dien Pratama",
  initials: "DP",
  role: "Data Scientist & ML Engineer",
  stackLine: "data scientist ~ ml & data engineering",
  tagline:
    "I build data systems that are explainable, monitored, and actually used — not just accurate on a notebook.",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  email: "akbardian64@gmail.com",
  availability: "open to work",
  socials: [
    { label: "GitHub", href: "https://github.com/ilydien", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ilydien", icon: "linkedin" },
    { label: "Email", href: "mailto:akbardian64@gmail.com", icon: "mail" },
  ],
  chips: [
    { label: "python", tone: "blue" },
    { label: "dbt", tone: "orange" },
    { label: "airflow", tone: "aqua" },
    { label: "pytorch", tone: "red" },
    { label: "bigquery", tone: "blue" },
    { label: "kubernetes", tone: "blue" },
    { label: "spark", tone: "orange" },
    { label: "mlflow", tone: "purple" },
    { label: "terraform", tone: "purple" },
    { label: "looker", tone: "yellow" },
    { label: "docker", tone: "blue" },
    { label: "postgres", tone: "blue" },
  ],
  stats: {
    today: "3h 42m",
    week: "21h 08m",
    note: "based on rolling 7-day activity",
  },
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  year: string;
  role: string;
  client: string;
  status: "deployed" | "archived";
  metric: string;
  /** URL repo GitHub proyek; kosong → fallback ke profil GitHub di kontak. */
  repo?: string;
  stack: string[];
  summary: string;
  metrics: { value: string; label: string }[];
  problem: string;
  approach: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "demand-forecasting",
    index: "001",
    title: "Demand forecasting untuk 1.400 SKU",
    year: "2026",
    role: "Lead Data Scientist",
    client: "Retail & distribusi",
    status: "deployed",
    metric: "-31% MAPE",
    stack: ["Python", "PyTorch", "Airflow", "BigQuery"],
    summary:
      "Mengganti forecast berbasis spreadsheet dengan model hierarkis yang memperhitungkan promosi, hari libur, dan kanibalisasi antar-SKU.",
    metrics: [
      { value: "-31%", label: "Mean absolute percentage error" },
      { value: "1.400", label: "SKU tercakup" },
      { value: "9", label: "Region operasional" },
    ],
    problem:
      "Tim perencanaan menghabiskan tiga hari setiap bulan untuk menyusun forecast manual. Akurasinya rendah pada SKU bermusim, dan tidak ada mekanisme untuk menjelaskan angka ke tim finance.",
    approach: [
      "Membangun hierarki forecast regional, kategori, lalu SKU dengan rekonsiliasi bottom-up.",
      "Menambahkan fitur promosi, kalender libur, dan lag kompetitor sebagai kovariat eksogen.",
      "Menulis lapisan penjelasan per-SKU: faktor mana yang menggeser prediksi dan seberapa besar.",
      "Menyediakan pipeline backfill dan monitoring drift harian di Airflow.",
    ],
    outcome:
      "Forecast bulanan kini selesai dalam sembilan menit, dengan MAPE turun 31% dibanding baseline. Tim finance menerima dekomposisi kontribusi per faktor untuk setiap angka yang dipakai.",
  },
  {
    slug: "realtime-fraud",
    index: "002",
    title: "Deteksi fraud real-time di jalur pembayaran",
    year: "2025",
    role: "ML Engineer",
    client: "Fintech",
    status: "deployed",
    metric: "38 ms p99",
    stack: ["Go", "Kafka", "Redis", "XGBoost"],
    summary:
      "Sistem scoring di bawah 40 ms dengan feature store streaming, aturan berlapis, dan jalur audit untuk setiap keputusan yang ditolak.",
    metrics: [
      { value: "38 ms", label: "Latensi p99" },
      { value: "+18%", label: "Fraud tertangkap" },
      { value: "0.4%", label: "False positive" },
    ],
    problem:
      "Model batch harian membuat transaksi berisiko tinggi lolos sebelum aturan diperbarui. Tim risiko tidak bisa mereproduksi alasan penolakan saat nasabah mengajukan banding.",
    approach: [
      "Memindahkan 60 fitur ke feature store streaming dengan jendela 30 detik sampai 30 hari.",
      "Menjalankan model gradient boosting di sidecar Go dengan model yang di-hot-swap tanpa downtime.",
      "Menyimpan snapshot fitur dan versi model untuk setiap keputusan agar bisa diaudit.",
      "Membangun dashboard drift dan simulasi threshold untuk tim risiko.",
    ],
    outcome:
      "Deteksi naik 18% pada volume yang sama, sementara false positive turun ke 0,4%. Setiap penolakan kini punya jejak audit yang bisa direproduksi dalam hitungan detik.",
  },
  {
    slug: "data-platform",
    index: "003",
    title: "Platform data dari nol untuk 40 analis",
    year: "2024",
    role: "Data Engineer",
    client: "Marketplace",
    status: "deployed",
    metric: "-42% cost",
    stack: ["dbt", "Snowflake", "Terraform", "Dagster"],
    summary:
      "Menyatukan tujuh sumber data terpisah menjadi satu lapisan semantik dengan kontrak data, pengujian otomatis, dan biaya yang bisa diprediksi.",
    metrics: [
      { value: "7 jadi 1", label: "Sumber kebenaran" },
      { value: "-42%", label: "Biaya query warehouse" },
      { value: "99.2%", label: "Uptime pipeline" },
    ],
    problem:
      "Setiap tim punya definisi metriknya sendiri. Angka pendapatan berbeda di tiga dashboard, dan tidak ada yang bisa menjelaskan mana yang benar.",
    approach: [
      "Memetakan 120 metrik ke satu model semantik dengan pemilik yang jelas.",
      "Menulis 400+ pengujian data: uniqueness, referential integrity, dan anomaly threshold.",
      "Menerapkan kontrak data antar-domain dengan versioning dan proses deprecation.",
      "Menata ulang partisi dan clustering untuk memotong biaya scan.",
    ],
    outcome:
      "Satu definisi metrik dipakai seluruh perusahaan. Biaya warehouse turun 42% pada kuartal pertama, dan waktu onboarding analis baru turun dari dua minggu menjadi tiga hari.",
  },
  {
    slug: "document-intelligence",
    index: "004",
    title: "Ekstraksi dokumen dengan human-in-the-loop",
    year: "2024",
    role: "Applied Scientist",
    client: "Asuransi",
    status: "archived",
    metric: "94% accuracy",
    stack: ["Python", "LayoutLM", "FastAPI", "Postgres"],
    summary:
      "Pipeline ekstraksi klaim yang menggabungkan model vision-language dengan antrean verifikasi, sehingga akurasi naik tanpa menambah kepala.",
    metrics: [
      { value: "94%", label: "Field accuracy" },
      { value: "-58%", label: "Waktu proses klaim" },
      { value: "12k", label: "Dokumen / bulan" },
    ],
    problem:
      "Petugas mengetik ulang data dari ribuan PDF setiap bulan. Kesalahan ketik menunda pembayaran dan sulit dilacak ke sumbernya.",
    approach: [
      "Melatih model ekstraksi layout-aware pada 8.000 dokumen berlabel.",
      "Merancang routing keyakinan: field dengan confidence rendah masuk antrean manusia.",
      "Menyimpan bounding box sumber untuk setiap field agar hasil bisa diverifikasi.",
      "Membangun loop umpan balik: koreksi petugas menjadi data latih berikutnya.",
    ],
    outcome:
      "Waktu proses klaim turun 58% dan akurasi field mencapai 94%. Model diperbarui setiap dua minggu dari koreksi nyata, bukan dari dataset statis.",
  },
  {
    slug: "model-observability",
    index: "005",
    title: "Observability untuk 12 model produksi",
    year: "2023",
    role: "Applied Scientist",
    client: "Telekomunikasi",
    status: "archived",
    metric: "-63% alert noise",
    stack: ["Python", "Prometheus", "Grafana", "MLflow"],
    summary:
      "Menyatukan metrik drift, latensi, dan kualitas prediksi ke satu dashboard dengan aturan alert yang tidak membanjiri tim on-call.",
    metrics: [
      { value: "-63%", label: "Alert noise per minggu" },
      { value: "12", label: "Model terpantau" },
      { value: "4 mnt", label: "Median deteksi drift" },
    ],
    problem:
      "Setiap model punya dashboard sendiri dan aturan alert yang dibuat ad-hoc. Tim on-call menerima puluhan notifikasi per hari, sebagian besar bukan masalah nyata.",
    approach: [
      "Menyeragamkan metrik: data drift, prediction drift, latensi p99, dan laju null.",
      "Menetapkan ambang per model berdasarkan distribusi historis, bukan angka bulat.",
      "Menggabungkan alert terkait menjadi satu insiden dengan tingkat keparahan.",
      "Menulis runbook singkat untuk tiga skenario yang paling sering terjadi.",
    ],
    outcome:
      "Alert turun 63% tanpa kehilangan insiden nyata, dan waktu deteksi drift memendek menjadi empat menit. On-call kini punya satu halaman untuk semua model.",
  },
];

export const capabilities = [
  {
    index: "01",
    title: "Modelling & Experiment",
    items: [
      "Forecasting hierarkis",
      "Ranking & rekomendasi",
      "Computer vision terapan",
      "Desain eksperimen A/B",
    ],
  },
  {
    index: "02",
    title: "Data Engineering",
    items: [
      "Batch & streaming pipeline",
      "Dimensional modelling",
      "Kontrak & kualitas data",
      "Orkestrasi & observability",
    ],
  },
  {
    index: "03",
    title: "ML Platform",
    items: [
      "Feature store",
      "Deployment & rollback",
      "Monitoring drift",
      "Evaluasi berkelanjutan",
    ],
  },
  {
    index: "04",
    title: "Komunikasi & Produk",
    items: [
      "Penjelasan model",
      "Prioritisasi use case",
      "Mentoring tim",
      "Dokumentasi keputusan",
    ],
  },
];

export const experience = [
  {
    period: "2024 — sekarang",
    role: "Lead Data Scientist",
    org: "Perusahaan retail nasional",
    place: "Jakarta",
    body: "Memimpin tiga orang, membangun forecast hierarkis untuk 1.400 SKU dan pipeline data yang dipakai tim finance setiap bulan.",
  },
  {
    period: "2022 — 2024",
    role: "Senior ML Engineer",
    org: "Platform pembayaran",
    place: "Singapura",
    body: "Feature store streaming, scoring sub-40 ms, dan jalur audit keputusan untuk tim risiko.",
  },
  {
    period: "2020 — 2022",
    role: "Data Engineer",
    org: "Marketplace regional",
    place: "Jakarta",
    body: "Menyatukan tujuh sumber data ke satu lapisan semantik, 400+ pengujian data, dan kontrak antar-domain.",
  },
  {
    period: "2019 — 2020",
    role: "Research Assistant",
    org: "Laboratorium pembelajaran mesin",
    place: "Bandung",
    body: "Riset evaluasi model dan penulisan makalah; membangun alat eksperimen yang dipakai lab.",
  },
];
