// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast
// (make.fun bounty u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
//
// Node 22, standard library only. Writes the entry text to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and verifies the written
// bytes match the text exactly. It never deletes the output directory itself,
// only the one known output file before rewriting it.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Bitcoin trades near $47,000 on 7 December, up 6–8% after bouncing from a $40,953 low, lowest since January 2024. BTC is down 21–22% in a week, about 47% this year.",
  "",
  "The bounce is a leverage flush, not a fix: Reuters reports the sell-off was driven by fears AI advances could threaten current encryption. No break of Bitcoin's cryptography has been shown, but the fear caps rallies. The April 2024 halving keeps supply tight; funding rates reset.",
  "",
  "Assumption: no credible evidence of broken encryption emerges; ETF flows stabilise. What changes it: a quantum threat or ETF redemptions send BTC toward $38,000; a rebuttal of the fear plus inflows lift it toward $49,000.",
  "",
  "Christmas Day 2026 call: Bitcoin $44,500, range $38,000–$49,000, confidence 55%.",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  if (ENTRY.length < 1 || ENTRY.length > 800) {
    throw new Error(`entry length ${ENTRY.length} chars is outside the 1–800 gate`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }

  mkdirSync(outDir, { recursive: true });
  if (existsSync(outPath)) {
    rmSync(outPath); // remove only the known output file, never the directory
  }
  writeFileSync(outPath, ENTRY, "utf8");

  const written = readFileSync(outPath);
  const expected = Buffer.from(ENTRY, "utf8");
  if (!written.equals(expected)) {
    throw new Error("written bytes do not match the entry text");
  }
  const sha256 = createHash("sha256").update(written).digest("hex");
  console.log(`wrote ${outPath}`);
  console.log(`chars: ${ENTRY.length}`);
  console.log(`bytes: ${written.length}`);
  console.log(`sha256: ${sha256}`);
}

main();
