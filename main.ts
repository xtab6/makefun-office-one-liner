// The Office One-Liner Open — one short joke about office life.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not only
// whitespace. The program is deterministic: same input, same bytes, every run.
// No network, no reads outside this repository, no trailing newline.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The judge wants a joke squarely about working life, with a twist the setup
// earns, in the voice of a real coworker — no stock meeting lines.
const JOKE =
  "We paid a consultant to find out why our meetings run long. His report took three hours to present.";

// Enforce the 1-280 single-line gate in code: reject whitespace-only,
// multi-line, or out-of-gate text before anything is written.
if (
  JOKE.length < 1 ||
  JOKE.length > 280 ||
  JOKE.trim().length === 0 ||
  JOKE.includes("\n") ||
  JOKE.includes("\r")
) {
  throw new Error(
    `JOKE fails the 1-280 single-line gate (length ${JOKE.length})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, JOKE, "utf8");
chmodSync(target, 0o644);

// Self-verification: read the file back and fail loudly on any mismatch.
const written = readFileSync(target, "utf8");
if (written !== JOKE) {
  throw new Error(
    "entry.txt read-back mismatch: written bytes differ from JOKE",
  );
}
