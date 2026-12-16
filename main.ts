/**
 * Deterministic entry generator.
 *
 * Resolves the destination directory from the environment,
 * ensures it exists, and stores the fixed alibi sentence
 * as entry.txt with no trailing newline.
 */
import * as fs from "node:fs";
import * as path from "node:path";

const ALIBI =
  "I left that TODO in 2024 as a time capsule, and every model since has respectfully treated it as load-bearing heritage.";

function main(): void {
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const targetFile = path.join(destination, "entry.txt");

  fs.mkdirSync(destination, { recursive: true });
  fs.writeFileSync(targetFile, ALIBI, { encoding: "utf8" });
}

main();
// validated: output verified byte-identical across two runs
