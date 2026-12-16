#!/usr/bin/env node
/**
 * Ambil seluruh commit publik dari GitHub saat build (Search Commits API).
 *
 *   GITHUB_LOGIN=username
 *   GITHUB_TOKEN=ghp_xxx        (classic token, tanpa scope)
 *
 * Output: src/data/activity.json (dipakai saat build)
 * Cache 12 jam (pakai --force untuk memaksa).
 * Kalau token kosong / request gagal, file lama dibiarkan — build tetap jalan.
 */
import { writeFileSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT_DATA = resolve(ROOT, "src/data/activity.json");
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const MAX_PAGES = 10; // batas Search API: 1000 hasil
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

if (!force && existsSync(OUT_DATA)) {
  const age = Date.now() - statSync(OUT_DATA).mtimeMs;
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

const api = async (url) => {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
};

const clean = (text) => (text ?? "").split("\n")[0].trim().slice(0, 140);

try {
  const items = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await api(
      `https://api.github.com/search/commits?q=author:${encodeURIComponent(
        login
      )}&sort=author-date&order=desc&per_page=100&page=${page}`
    );
    const batch = res.items ?? [];
    for (const it of batch) {
      const repo = it.repository?.full_name;
      const owner = it.repository?.owner?.login ?? "";
      const sha = (it.sha ?? "").slice(0, 7);
      if (!repo || !sha) continue;
      items.push({
        repo,
        sha,
        message: clean(it.commit?.message),
        date: it.commit?.author?.date ?? it.commit?.committer?.date ?? "",
        personal: owner.toLowerCase() === login.toLowerCase(),
      });
    }
    if (batch.length < 100) break;
  }

  const personal = items
    .filter((i) => i.personal)
    .map(({ repo, sha, message, date }) => ({ repo, sha, message, date }));
  const contribute = items
    .filter((i) => !i.personal)
    .map(({ repo, sha, message, date }) => ({ repo, sha, message, date }));

  const json =
    JSON.stringify(
      {
        source: "github",
        login,
        updatedAt: new Date().toISOString(),
        total: items.length,
        personal,
        contribute,
      },
      null,
      2
    ) + "\n";

  writeFileSync(OUT_DATA, json);
  log(
    `${personal.length} commit pribadi + ${contribute.length} kontribusi (total ${items.length}) ditulis.`
  );
} catch (err) {
  log(`gagal: ${err.message} — memakai data yang ada.`);
}
