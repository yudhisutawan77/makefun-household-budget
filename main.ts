// HomeLedger hand-in (Node 22, standard library only).
// Copies the static site (app/) and its screenshots to the output directory
// and writes dossier.json with the vendored make.fun library, exactly as the
// kit's starter does. vendor/makefun-frontend.ts is the kit copy, unchanged.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Where the entry goes: the grader's /output, or MAKEFUN_OUTPUT_DIR outside
// it. ENTRY_OUT may name a file (the grader's entry file) — then its parent
// directory is the output directory — or a directory itself.
function resolveOutputDir() {
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  const entryOut = process.env.ENTRY_OUT;
  if (entryOut) return entryOut.endsWith(".txt") || entryOut.endsWith(".json")
    ? dirname(entryOut)
    : entryOut;
  return "/output";
}

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = resolveOutputDir();

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Same caps the scorer enforces: at most 4 screenshots of 256 KiB, app/ at
// most 993 entries / 16 MiB, dossier text at most 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log(`HomeLedger written to ${outDir}`);
