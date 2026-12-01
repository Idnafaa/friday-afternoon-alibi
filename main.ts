// The Friday Afternoon Alibi — writes one excuse line to /output/entry.txt.
// Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  'Incident report: at 16:47 I merged the branch called "do-not-merge." It merged beautifully. Rollback is a Monday word. I am a Friday word: sorry.';

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY_LINE + "\n", "utf8");
  console.log(`wrote ${ENTRY_LINE.length} chars to ${OUTPUT_PATH}`);
}

main();
