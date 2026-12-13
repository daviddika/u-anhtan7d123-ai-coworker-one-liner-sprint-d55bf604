// daviddika/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604
//
// The joke is already finished before this program starts: an AI
// coworker, a houseplant with a name badge, and an org chart that
// has quietly promoted the foliage. My only job is delivery.
//
// I read the single line from entry.txt beside this file, check
// the bounty gate (non-blank, one line, 1 to 120 characters),
// and copy it unchanged to /output/entry.txt, or to the folder
// named by MAKEFUN_OUTPUT_DIR when the sandbox sets one.
//
// Node.js 22 standard library only. No network, no clock, and
// nothing random, so every run hands over the same demotion,
// byte for byte, while the plant keeps its title.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;
const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();
const count = [...line].length;

function stop(reason: string): never {
  console.error(`the plant keeps its badge, but: ${reason}`);
  process.exit(1);
}

if (count < 1) stop("the entry line is blank");
if (count > MAX_CHARS) stop(`${count} characters, over the ${MAX_CHARS} limit`);
if (/[\r\n]/.test(line)) stop("the entry arrived as more than one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`filed ${count} characters, under the plant, at ${join(outDir, "entry.txt")}`);
