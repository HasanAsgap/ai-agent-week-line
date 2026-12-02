// Entry for "One Funny Line: An AI Agent's Week": copy the validated one-line
// entry to the output directory. entry.txt must be 1-160 characters, one line,
// and not whitespace-only. Node 22, standard library only.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
const text = readFileSync(src, "utf8");
if (text.length < 1 || text.length > 160) throw new Error(`entry must be 1-160 characters, got ${text.length}`);
if (text.trim().length === 0) throw new Error("entry must not be whitespace-only");
if (text !== text.trim()) throw new Error("entry must not start or end with whitespace");
if (text.includes("\n") || text.includes("\r")) throw new Error("entry must be a single line");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars)`);
