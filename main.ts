// One Packet, One Genius Upgrade — make.fun entry.
// My angle: bloom the seasoning in chili crisp, then emulsify off-heat
// with egg yolk and starchy broth so the sauce coats like a restaurant's.
// Writes one original line (1-180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Bloom garlic and the seasoning packet in hot chili crisp, then toss the noodles off-heat with a raw egg yolk and starchy broth until glossy, fiery and silk-coated.`;

// Local gate check before writing: the rules want a single line of
// 1-180 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-180`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The upgrade is one technique: bloom, then emulsify off the heat.
for (const step of ["chili crisp", "off-heat", "egg yolk", "starchy broth"]) {
  if (!LINE.includes(step)) throw new Error(`upgrade is missing ${step}`);
}
console.log("Technique check passed: bloom, emulsify, coat.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one kitchen-tested upgrade, inside the 180-char gate.
