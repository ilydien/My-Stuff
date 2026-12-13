#!/usr/bin/env node
/**
 * Ambil aktivitas push terbaru dari GitHub saat build.
 *
 *   GITHUB_LOGIN=username
 *   GITHUB_TOKEN=ghp_xxx        (classic token, tanpa scope)
 *
 * Output: src/data/activity.json
 * Cache 12 jam (pakai --force untuk memaksa).
 * Kalau token kosong / request gagal, file lama dibiarkan — build tetap jalan.
 */
import { writeFileSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "src/data/activity.json");
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const LIMIT = 5;
const force = process.argv.includes("--force");

try {
  process.loadEnvFile(resolve(ROOT, ".env"));
} catch {
  // .env tidak wajib ada
}

const login = process.env.GITHUB_LOGIN?.trim();
const token = process.env.GITHUB_TOKEN?.trim();

const log = (msg) => console.log(`[activity] ${msg}`);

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

const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-build",
};

const api = async (path) => {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
};

try {
  const repos = (
    await api(`/users/${login}/repos?sort=pushed&per_page=30`)
  )
    .filter((repo) => !repo.fork)
    .slice(0, LIMIT);

  const items = [];
  for (const repo of repos) {
    let message = "";
    let sha = "";
    try {
      const commits = await api(`/repos/${repo.full_name}/commits?per_page=1`);
      const latest = commits[0];
      if (latest) {
        message = (latest.commit?.message ?? "").split("\n")[0].trim();
        sha = latest.sha.slice(0, 7);
      }
    } catch {
      // repo kosong / tanpa commit — biarkan pesan kosong
    }

    items.push({
      repo: repo.full_name,
      url: repo.html_url,
      branch: repo.default_branch,
      pushedAt: repo.pushed_at,
      language: repo.language,
      message,
      sha,
    });
  }

  writeFileSync(
    OUT,
    JSON.stringify(
      {
        source: "github",
        login,
        updatedAt: new Date().toISOString(),
        items,
      },
      null,
      2
    ) + "\n"
  );
  log(`${items.length} aktivitas ditulis ke src/data/activity.json`);
} catch (err) {
  log(`gagal: ${err.message} — memakai data yang ada.`);
}
