import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "From $1,311, ETH closes at $1,250 tomorrow (Dec 6 UTC): 14 straight ETF outflow sessions ($957M since Nov 16, $70M on Dec 4) leave no weekend bid while US funds are shut, $604M of ETH liquidations in 24h keep forced selling ahead of spot, and $1,300 already broke intraday.";
const INVALIDATION =
  "Invalidated on a 4H close above $1,383, the Brandt support that failed.";
const ENTRY = CALL + " " + INVALIDATION;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
