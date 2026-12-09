// One-sentence debugging rule entry.
// Writes a single debugging rule (<=200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision 2 (final): tightened the ending — the rule now closes on the
// memorable contrast "upstream, not downstream" instead of the wordier
// "before debugging anything downstream". Trap: a step that reports
// success while changing nothing (silent failure). Move: distrust the
// exit code and verify the artifact it claims to have made.
const RULE =
  "When a step reports success but nothing changed, distrust its exit code and verify the artifact it claims to have made — the failure is upstream, not downstream.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RULE, "utf8");
console.log(`wrote ${RULE.length} chars to /output/entry.txt`);
console.log(RULE);
