// The gag: a wide-eyed cat pleads innocence beside a sofa it has
// clearly just shredded — stuffing out, fur everywhere, paw still up.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const scriptDir = dirname(fileURLToPath(import.meta.url));
const candidates = [join(scriptDir, "entry.png"), join(process.cwd(), "entry.png")];
const source = candidates.find((p) => existsSync(p));
if (!source) throw new Error("entry.png not found next to main.ts or in cwd");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
