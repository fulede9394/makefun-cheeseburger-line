// A classic cheeseburger compressed into one line: ordered steps with
// quantities, joined into a single recipe sentence.
import { mkdirSync, writeFileSync } from "node:fs";

type Step = { action: string; detail: string };

const steps: Step[] = [
  { action: "toast", detail: "bun" },
  { action: "sear", detail: "45g salted beef patty" },
  { action: "add", detail: "American cheese, 2 pickles, pinch diced onion" },
  { action: "sauce", detail: "1 tsp ketchup, 1/2 tsp mustard" },
  { action: "close", detail: "wrap 1 min" },
];

const entry =
  steps.map((s) => `${s.action} ${s.detail}`).join("; ") + ".";
const capitalised = entry.charAt(0).toUpperCase() + entry.slice(1);
if (capitalised.length > 160)
  throw new Error(`entry too long: ${capitalised.length}`);

try {
  writeFileSync("/output/entry.txt", capitalised + "\n");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", capitalised + "\n");
}
console.log(capitalised);
console.log(`chars: ${capitalised.length}`);
