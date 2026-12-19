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
  name: "dien",
  initials: "dien",
  role: "Data Science Student",
  stackLine: "Data Science Student",
  tagline:
    "Just Data Science student who that curious about technology, i do what i like and seek what i need",
  location: "Central Java - Surakarta, Indonesia",
  timezone: "Asia/Jakarta",
  timezoneLabel: "WIB",
  timezoneUtc: "UTC+7",
  email: "akbardian64@gmail.com",
  availability: "open to work",
  socials: [
    { label: "GitHub", href: "https://github.com/ilydien", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dienakmalin", icon: "linkedin" },
    { label: "Email", href: "mailto:akbardian64@gmail.com", icon: "mail" },
  ],
  chips: [
    { label: "python", tone: "blue" },
    { label: "sql server", tone: "orange" },
    { label: "neovim", tone: "aqua" },
    { label: "linux", tone: "blue" },
    { label: "jupyter notebook", tone: "blue" },
    { label: "tableau", tone: "yellow" },
    { label: "docker", tone: "cyan" },
    { label: "postgres", tone: "blue" },
    { label: "github", tone: "red" },
    { label: "pandas", tone: "yellow" },
    { label: "tailscale", tone: "yellow" },
  ],
};

export type Project = {
  slug: string;
  index: string;
  /** Judul lengkap untuk panel detail & grid. */
  title: string;
  /** Versi pendek untuk teks besar di kartu wheel. */
  shortTitle: string;
  metric: string;
  repo?: string;
  /** Screenshot untuk slot media kartu grid. */
  image?: string;
  /** Sembunyikan sementara dari daftar project tanpa menghapus datanya. */
  hidden?: boolean;
  stack: string[];
  summary: string;
  metrics: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: "runeterrag",
    index: "001",
    title: "RuneTerraG - Hybrid GraphRAG",
    shortTitle: "runeterrag",
    metric: "0.748 nDCG@10",
    repo: "https://github.com/ilydien/runeterrag",
    image: "/projects/runeterrag.webp",
    stack: ["Python", "FastAPI", "Neo4j", "Qdrant", "Astro", "Docker"],
    summary:
      "Hybrid GraphRAG for Legends of Runeterra card knowledge: Neo4j stores entities and relations, Qdrant stores multilingual-e5-large embeddings, and vector retrieval is fused with text-to-Cypher via RRF to produce answers cited with cardCode.",
    metrics: [
      { value: "0.748", label: "hybrid retrieval nDCG@10" },
      { value: "0.853", label: "RAGAS faithfulness" },
      { value: "2.512", label: "LoR cards · 11 sets" },
    ],
  },
  {
    slug: "wmata-late-bus",
    index: "002",
    title: "Real-Time Bus Lateness Platform",
    shortTitle: "late bus prediction",
    metric: "34 containers",
    repo: "https://github.com/ilydien/late-bus-prediction",
    image: "/projects/late-bus.webp",
    stack: [
      "Python",
      "Apache Spark",
      "NATS JetStream",
      "Debezium",
      "PostgreSQL",
      "LightGBM",
      "FastAPI",
    ],
    summary:
      "Medallion data platform for WMATA transit and traffic data that predicts bus lateness at the final stop in near real time: bronze on SeaweedFS, silver/gold on PostgreSQL + Spock multi-master clusters, CDC via Debezium into NATS JetStream, Spark, LightGBM + MLflow, and the MetroPulse DC dashboard.",
    metrics: [
      { value: "34", label: "containers end to end" },
      { value: "LightGBM", label: "stream inference + MLflow registry" },
      { value: "27", label: "services health monitoring" },
    ],
  },
  {
    slug: "job-ontorag",
    index: "003",
    title: "Ontology Career Recommender",
    shortTitle: "ontorag",
    metric: "O*NET + SWRL",
    repo: "https://github.com/ilydien/job-OntoRAG",
    image: "/projects/ontorag-career.png",
    stack: [
      "Python",
      "OWLready2",
      "SWRL/Pellet",
      "SQLite FTS5",
      "RDF/OWL",
      "sentence-transformers",
    ],
    summary:
      "Free-text reccommender Indonesian career profiles: extracts preferences through ontology vocabulary, retrieves candidates with SQLite FTS5/BM25 plus optional embeddings, then uses SWRL/Pellet reasoning for eligibility tiers and evidence-based ranking.",
    metrics: [
      { value: "O*NET", label: "ontology + ABox" },
      { value: "SWRL", label: "eligibility tiers via Pellet" },
      { value: "FTS5", label: "lexical · semantic · hybrid" },
    ],
  },
  {
    slug: "esp32-clockstation",
    index: "004",
    hidden: true,
    title: "ESP32 ClockStation",
    shortTitle: "esp32 clockstation",
    metric: "ESP32 · TFT",
    repo: "https://github.com/ilydien/ESP32-ClockStation",
    stack: ["C++", "Arduino", "ESP32", "ST7735 TFT", "Open-Meteo API", "WiFi"],
    summary:
      "ESP32 clock station firmware with a 160×128 ST7735 TFT display: clock and date pages, Open-Meteo weather and air quality for the Surakarta area, WiFi speed test via Cloudflare, page navigation buttons, and input debouncing.",
    metrics: [
      { value: "160×128", label: "ST7735 TFT display" },
      { value: "Open-Meteo", label: "weather & air quality" },
      { value: "WiFi", label: "speed test via Cloudflare" },
    ],
  },
  {
    slug: "dxy-volatility-predictor",
    index: "005",
    hidden: true,
    title: "DXY Volatility & Price Predictor",
    shortTitle: "dxy volatility predictor",
    metric: "37 features · Ridge",
    repo: "https://github.com/ilydien/DXY-Volatility-Predictor",
    stack: [
      "Python",
      "Kafka",
      "Prefect",
      "scikit-learn",
      "PostgreSQL",
      "Dragonfly",
      "Streamlit",
      "Grafana",
    ],
    summary:
      "Hybrid batch + streaming ML pipeline predicting DXY volatility and price from EUR/USD, USD/JPY, GBP/USD, VIX, and S&P 500: WebSocket/REST ticks into Kafka, Ridge + StandardScaler with 37 features, Prefect batch inference, Streamlit dashboard, and Prometheus/Grafana/Loki monitoring.",
    metrics: [
      { value: "37", label: "time-series features · Ridge" },
      { value: "16", label: "Docker Compose services" },
      { value: "60 s", label: "batch inference interval" },
    ],
  },
  {
    slug: "gold-prediction",
    index: "006",
    hidden: true,
    title: "Real-Time Gold Price Prediction",
    shortTitle: "gold prediction",
    metric: "Kafka + Spark",
    repo: "https://github.com/ilydien/Gold-Prediction",
    stack: [
      "Python",
      "Kafka",
      "Apache Spark",
      "Garage",
      "Prefect",
      "scikit-learn",
      "FastAPI",
      "PostgreSQL",
      "Grafana",
    ],
    summary:
      "Real-time gold price monitoring and prediction system using Kafka, Spark Structured Streaming, Garage object storage, Prefect orchestration, scikit-learn models (Linear Regression, KNN, Random Forest), FastAPI + PostgreSQL serving, Grafana dashboards, and Telegram alerts.",
    metrics: [
      { value: "5", label: "tickers polled every 1–5 s" },
      { value: "3", label: "models: LR · KNN · Random Forest" },
      { value: "4", label: "team roles: ingestion / MLOps / serving" },
    ],
  },
  {
    slug: "wadidaw-studio",
    index: "007",
    title: "WadiDAW Studio - AI Audio Mixing",
    shortTitle: "wadidaw studio",
    metric: "0.244 dB MAE",
    repo: "https://github.com/savitar393/wadidaw-studio",
    image: "/projects/wadidaw-studio.webp",
    stack: [
      "Python",
      "PyTorch",
      "HTDemucs",
      "IndoBERT",
      "FastAPI",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SQLite",
    ],
    summary:
      "Text-guided 4-stem music mixing from Indonesian prompts: HTDemucs stem separation, gain/EQ/pan encoders (MERT, AST, BEATs, CNN + IndoBERT), 44.1 kHz stereo render with a −1 dBFS limiter, and a React 19 + TypeScript + Tailwind v4 web stack over FastAPI and SQLite WAL.",
    metrics: [
      { value: "0.244 dB", label: "test human MAE (MERT + IndoBERT)" },
      { value: "4", label: "stems via HTDemucs" },
      { value: "44.1 kHz", label: "stereo render + −1 dBFS limiter" },
    ],
  },
  {
    slug: "panenku",
    index: "008",
    title: "Panenku - B2B Harvest Marketplace",
    shortTitle: "panenku",
    metric: "B2B · ElysiaJS",
    repo: "https://github.com/prayudahlah/panenku",
    image: "/projects/panenku.webp",
    stack: [
      "JavaScript",
      "React",
      "TypeScript",
      "ElysiaJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Docker",
      "Nginx",
      "Tailscale",
    ],
    summary:
      "B2B harvest marketplace information system with negotiation and partnership/contracts: React frontend, Elysia.js (TypeScript) backend, PostgreSQL 16 + Drizzle ORM, session auth, Docker Compose + Nginx reverse proxy, and distributed development via Tailscale.",
    metrics: [
      { value: "B2B", label: "harvest marketplace + contracts" },
      { value: "PostgreSQL 16", label: "Drizzle ORM + session auth" },
      { value: "4-node", label: "distributed dev via Tailscale" },
    ],
  },
].filter((p) => !p.hidden);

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
    period: "2024 - Now",
    role: "Undergraduate Data Science Student",
    org: "Sebelas Maret University",
    place: "Surakarta",
    body: "Studying data science with a focus on machine learning, data visualization, data engineering, orchestration, LLMs and end-to-end deploying.",
  },
  {
    period: "September 2026 - December 2026",
    role: "Lab Practice Assistant",
    org: "Data Visualization Method",
    body: "Assisting students in understanding data visualization concepts, guiding practical sessions, and providing technical support in developing effective data visualizations.",
  },
  {
    period: "January 2026 - December 2026",
    role: "Head of Strategic Research and Action",
    org: "BEM Fatisda",
    body: "Leading strategic research and advocacy initiatives, seek hot topic problem from university or national for deep research and make a research on it",
  },
];
