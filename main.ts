// The gag: Exhibit A is the shredded sofa, stuffing spilling out.
// Exhibit B is the cat — wide-eyed, paw still raised, fur on its
// whiskers — already rehearsing its alibi: "I was nowhere near it."
// The picture is the punchline; this file just delivers it intact.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Dedupe candidates (script dir may equal cwd) and keep lookup order stable.
const candidates = [...new Set([join(scriptDir, "entry.png"), join(process.cwd(), "entry.png")])];
const source = candidates.find((p) => existsSync(p));
if (!source) throw new Error(`entry.png not found; looked in: ${candidates.join(", ")}`);

// Fail loudly on a truncated/corrupt asset instead of submitting a broken image:
// a real PNG is non-empty and starts with the 8-byte PNG signature.
const { size } = statSync(source);
const header = readFileSync(source).subarray(0, 8);
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (size === 0 || !header.equals(PNG_SIGNATURE)) {
  throw new Error(`entry.png at ${source} is not a valid PNG (${size} bytes)`);
}

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
// Skip the copy when source and destination are the same file.
if (resolve(source) !== dest) copyFileSync(source, dest);

// Verify the delivered copy is byte-for-byte the same size as the source.
if (statSync(dest).size !== size) {
  throw new Error(`copied entry.png size mismatch: expected ${size} bytes`);
}
