// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Entry for make.fun bounty u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.
// Writes exactly one line (at most 200 characters) to /output/entry.txt,
// with no trailing newline, so the character count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I dropped you: 43 devices, your neighbour's microwave, and a firmware update all blinked at once, and I chose peace over your video call.";

// Gate checked locally with ./test.sh: 144 of 200 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
