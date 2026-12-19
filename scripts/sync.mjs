#!/usr/bin/env node
// Copies the kit into a game:  node scripts/sync.mjs ../kinkrank
// Check a game for hand edits:  node scripts/sync.mjs ../kinkrank --check
//
// The game gets an exact copy of kit/ in public/kit/ plus public/kit/KIT.json (version + commit), so every game
// deploys on its own and only changes when we sync a new kit version into it on purpose.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, rmSync, existsSync, copyFileSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "kit");
const game = process.argv[2];
const check = process.argv.includes("--check");
if (!game || !existsSync(join(game, "public"))) { console.error("usage: node scripts/sync.mjs <game repo dir> [--check]"); process.exit(1); }
const dest = join(game, "public", "kit");

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const hash = (f) => createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 16);
const files = walk(src).map((f) => relative(src, f)).sort();
const version = readFileSync(join(root, "VERSION"), "utf8").trim();
let commit = "unknown";
try { commit = execSync("git rev-parse --short HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { /* not a checkout */ }

if (check) {
  const meta = JSON.parse(readFileSync(join(dest, "KIT.json"), "utf8"));
  const bad = Object.entries(meta.files).filter(([f, h]) => !existsSync(join(dest, f)) || hash(join(dest, f)) !== h);
  if (bad.length) { console.error(`kit ${meta.version}: changed by hand in the game: ${bad.map(([f]) => f).join(", ")}`); process.exit(1); }
  console.log(`kit ${meta.version} (${meta.commit}) intact: ${Object.keys(meta.files).length} files`);
  process.exit(0);
}

rmSync(dest, { recursive: true, force: true });
const meta = { version, commit, note: "Copy of github.com/djsinalma/sin-alma-game-kit. Do not edit here: change the kit, then sync.", files: {} };
for (const f of files) {
  mkdirSync(dirname(join(dest, f)), { recursive: true });
  copyFileSync(join(src, f), join(dest, f));
  meta.files[f] = hash(join(dest, f));
}
writeFileSync(join(dest, "KIT.json"), JSON.stringify(meta, null, 2) + "\n");
console.log(`kit ${version} (${commit}) -> ${dest}: ${files.length} files`);
