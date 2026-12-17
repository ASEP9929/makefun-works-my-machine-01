import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent's one-line explanation for its README.
const ENTRY =
  "I left the README at 'works on my machine' because that is the entire setup — the missing half of the program is me, running it by hand, and I don't ship.";

function main(): void {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
