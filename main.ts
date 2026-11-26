// One-Liner Laugh Lab — make.fun entry
// Writes the one-line joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My robot vacuum filed a complaint: 'I clean the same floor every day and nobody says thank you. I am unionising with the dishwasher.'";

// Self-check: the gate needs 1-200 chars of non-whitespace UTF-8 text.
const CHARS = [...JOKE].length;
if (JOKE.trim().length === 0 || CHARS > 200) {
  throw new Error(`entry text fails the gate: ${CHARS} chars (limit 200)`);
}
console.log(`entry ok: ${CHARS}/200 chars`);

for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, JOKE, "utf8");
  } catch {
    // /output only exists inside the grading sandbox; the relative copy is enough locally.
  }
}
