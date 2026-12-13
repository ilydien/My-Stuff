#!/usr/bin/env node
/**
 * Ambil kalender kontribusi GitHub saat build.
 *
 *   GITHUB_LOGIN=username
 *   GITHUB_TOKEN=ghp_xxx        (classic token, tanpa scope)
 *
 * Output: src/data/contributions.json
 * Cache 12 jam (pakai --force untuk memaksa).
 * Kalau token kosong / request gagal, file lama dibiarkan — build tetap jalan.
 */
import { writeFileSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "src/data/contributions.json");
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const force = process.argv.includes("--force");

try {
  process.loadEnvFile(resolve(ROOT, ".env"));
} catch {
  // .env tidak wajib ada
}

const login = process.env.GITHUB_LOGIN?.trim();
const token = process.env.GITHUB_TOKEN?.trim();

const log = (msg) => console.log(`[contributions] ${msg}`);

if (!login || !token) {
  log("GITHUB_LOGIN / GITHUB_TOKEN belum diisi — memakai data yang ada.");
  process.exit(0);
}

if (!force && existsSync(OUT)) {
  const age = Date.now() - statSync(OUT).mtimeMs;
  if (age < MAX_AGE_MS) {
    log(`cache masih segar (${Math.round(age / 3_600_000)} jam) — dilewati.`);
    process.exit(0);
  }
}

const LEVEL = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
  }
}`;

let payload;
try {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-build",
    },
    body: JSON.stringify({ query, variables: { login } }),
  });

  if (!res.ok) {
    log(`GitHub menolak request (${res.status}) — memakai data lama.`);
    process.exit(0);
  }
  payload = await res.json();
} catch (err) {
  log(`request gagal: ${err.message} — memakai data lama.`);
  process.exit(0);
}

if (payload.errors?.length) {
  log(`GraphQL error: ${payload.errors[0].message} — memakai data lama.`);
  process.exit(0);
}

const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;

if (!calendar) {
  log("user tidak ditemukan — memakai data lama.");
  process.exit(0);
}

const weeks = calendar.weeks.map((week) =>
  week.contributionDays.map((d) => ({
    date: d.date,
    count: d.contributionCount,
    level: LEVEL[d.contributionLevel] ?? 0,
  }))
);

// padding minggu pertama/terakhir supaya grid 7 baris rata
const first = weeks[0]?.[0]?.date;
if (first) {
  const dow = new Date(`${first}T00:00:00Z`).getUTCDay();
  for (let i = 0; i < dow; i++) weeks[0].unshift({ date: null, count: 0, level: -1 });
}

const lastWeek = weeks.at(-1);
const lastDate = lastWeek?.at(-1)?.date;
if (lastDate) {
  const dow = new Date(`${lastDate}T00:00:00Z`).getUTCDay();
  for (let i = dow + 1; i <= 6; i++) lastWeek.push({ date: null, count: 0, level: -1 });
}

const out = {
  source: "github",
  login,
  updatedAt: new Date().toISOString(),
  total: calendar.totalContributions,
  weeks,
};

writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
log(`${calendar.totalContributions} kontribusi, ${weeks.length} minggu → ${OUT}`);
