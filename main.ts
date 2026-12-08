// The Office One-Liner Open — one short joke about office life.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not only
// whitespace. The program is deterministic: same input, same bytes, every run.
// No network, no reads outside this repository, no trailing newline.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "We paid a consultant to find out why our meetings run long. His report took three hours to present.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, JOKE, "utf8");
chmodSync(target, 0o644);
