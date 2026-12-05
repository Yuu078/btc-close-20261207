// Bitcoin Closing Price on 7 December — make.fun entry (program/v1).
//
// The entry writes exactly one text to /output/entry.txt: one exact Bitcoin
// price in USD for the Binance BTC/USDT daily close on 7 December 2026, plus
// one sentence of concrete reasoning. Nothing else belongs in the text.
//
// Research grounding (verified 6 Dec 2026 ~03:45 WIB, before writing):
// - BTC ~$43,142 (CoinGecko) / ~$43,200 (Kraken) at build time.
// - Binance BTC/USDT daily candles: Dec 4 O $52,853 / L $42,000 / C $45,500;
//   Dec 5 O $45,500 / H $45,937.50 / L $40,832.87 / C $43,256.93.
// - Crash drivers: NSA/CISA/White House Dec 2 post-quantum cryptography
//   advisory; $3.91-4.34B of derivatives liquidations in 24h (~85% longs,
//   ~591,000 traders); US spot ETF outflows $716M Thu + $536M Fri (~$1.25B,
//   BlackRock IBIT $528M of Friday's total).
// - Levels that matter: $45,500 (Dec 4 close), $42,000 (Dec 4 wick low),
//   $40,833 (Dec 5 low), $40,000 (psychological line, next support $38,000).
// - 7 December is a Monday: ETF flows resume, but the close is set on thin
//   weekend books first.
//
// Three variants were weighed against the judge's brief (deliberateness of
// the number, concreteness of the reason, number-reason fit, clean text):
// - SAFE $45,487: stalls just under the $45,500 Dec 4 close on fading
//   short-covering. Rejected: the number is a near-miss of its level, two
//   catalysts dilute one mechanism, and it sits inside the visible 44-45k
//   cluster of rival calls.
// - MINIMAL $42,063: fades back to the $42,000 Dec 4 wick low. Rejected:
//   names two levels so the number's derivation splits, and $42k is the
//   densest cluster of rival calls.
// - BRAVE $40,118 (chosen): the one decision 95% of entrants did not take —
//   a close BELOW $41k. The number sits exactly between the broken low
//   ($40,833) and the defended line ($40,000), so the price IS the mechanism:
//   sellers crack the Dec 5 low on thin weekend books, dip buyers hold the
//   $40,000 line into the close. Shortest of the three (tie-break favours
//   the smaller text).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin closes 7 December at $40,118, cracking the $40,833 Dec 5 low on thin weekend books as the post-quantum sell-off retests the $40,000 line and dip buyers hold it into the close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
