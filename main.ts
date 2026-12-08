import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Perfect. Every traffic light. Exactly what a robot trained on traffic lights would do. Please try again, but worse.";

const out = process.env.OUTPUT_DIR
  ? `${process.env.OUTPUT_DIR}/entry.txt`
  : "/output/entry.txt";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters.
// Also reject newlines: the brief asks for a single line, and a stray
// line break would read as two entries to the pairwise judge.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error(`entry line outside gate: ${chars} chars`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
process.stdout.write(line);
