// Cross-platform copy of standalone build assets (replaces `cp -r` which fails
// under PowerShell where `cp` is an alias for Copy-Item without `-r`).
import { cp, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const standalone = resolve(root, ".next/standalone");

if (!existsSync(standalone)) {
  console.error("standalone output not found; run `next build` first.");
  process.exit(1);
}

async function copyDir(from, to) {
  await mkdir(dirname(to), { recursive: true });
  await cp(from, to, { recursive: true });
}

await copyDir(resolve(root, ".next/static"), resolve(standalone, ".next/static"));
await copyDir(resolve(root, "public"), resolve(standalone, "public"));
console.log("standalone assets copied.");
