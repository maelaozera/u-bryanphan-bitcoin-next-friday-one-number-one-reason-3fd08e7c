// Bitcoin Next Friday: One Number, One Reason
// A single dated BTC price call for Friday, Dec 18, 2026, with one reason.
// Spot was near 47.8k on Dec 13 after the Dec 9 Fed hike; the Dec 18
// weekly options expiry carries heavy open interest with max pain well
// above spot, so dealer hedging pulls price toward the 50k gamma magnet.
// Repair note: this comment documents the call; the entry line is unchanged.

import { mkdirSync, writeFileSync } from "node:fs";

const targetDate = "Friday, Dec 18, 2026";
const priceCall = "$50,400";
const reason =
  "2.33B in Dec 18 options expire that day, and dealer hedging toward " +
  "the 50k gamma magnet pulls price up from spot";

const line = `BTC ${priceCall} on ${targetDate}: ${reason}.`;

function checkGate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (text.length > 160) {
    throw new Error(`entry line is ${text.length} chars, gate is 160`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

checkGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} chars)`);
