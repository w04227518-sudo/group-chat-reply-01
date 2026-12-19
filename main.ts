import { mkdirSync, writeFileSync } from "node:fs";

// Final pass: stakes stay high, wording stays one line,
// and a guard enforces the 1-180 character gate.
type Entry = { text: string; limit: number };

function buildEntry(): Entry {
  const dare = "whoever sends the next message";
  const price = "owes everyone in this chat lunch";
  return { text: `We can settle this right now: ${dare} ${price}.`, limit: 180 };
}

function validate(entry: Entry): string {
  const clean = entry.text.trim().replace(/\s+/g, " ");
  if (!clean || clean.length > entry.limit) {
    throw new Error(`entry length ${clean.length} outside 1-${entry.limit}`);
  }
  if (clean.includes("\n")) throw new Error("entry must be one line");
  return clean;
}

const finalText = validate(buildEntry());
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText + "\n", "utf8");
console.log(finalText);
