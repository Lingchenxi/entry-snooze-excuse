// Snooze excuse, final rewrite after round two ranked 2131 of 4934.
// Sixteen fresh candidates were written; the cat hostage was strongest.
// The pillow bargain scored better in round one, so this keeps a concrete culprit.
// A cat asleep on your chest is a scene everyone has lived.
// Legally furniture turns staying in bed into a status, not a choice.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Please, alarm, hit snooze — the cat is asleep on my chest and legally that makes me furniture now.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Revision one: line is 98 characters, inside the 200 gate.
// Revision two: legally furniture kept as the closing reversal.
