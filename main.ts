import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: celebrate fixes to the wrong build.
const setup = "For 9 hours I debugged last Tuesday's build, cheering as every fix turned the tests green.";
// Turn: the current bug remains untouched.
const turn = "Today's build still has the bug, untouched and undefeated.";
// Kicker: reward the bug's persistence.
const kicker = "It has since been promoted to senior engineer.";
const entry = [setup, turn, kicker].join(" ");

const characterCount = Array.from(entry).length;
if (/[\r\n\u2028\u2029]/u.test(entry) || characterCount < 1 || characterCount > 240) {
  throw new Error("Entry must be a single line of 1 to 240 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
