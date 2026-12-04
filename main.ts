// SPDX-License-Identifier: MIT
// Turn $25 Into More in 7 Days: One Line.
// One deterministic program (Node 22, standard library only) that writes a
// single one-line money plan to /output/entry.txt: a thrift-store board-game
// flip — five $5 games in, $20 each out, $100 by Friday, with a $10 fallback
// on day five for anything unsold.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Saturday morning, spend $25 on five $5 thrift-store board games, check every piece is there, list each at $20 on Marketplace; all five sold by Friday is $100, and anything left drops to $10 on day five.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
