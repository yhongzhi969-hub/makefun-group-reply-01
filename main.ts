import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One 20-word message that ends the heated group chat: a mock-official ruling
// plus a dessert penalty for anyone who keeps the thread alive.
const line =
  "Ruling from the couch: we meet at Grandma's, bring one dish each, and anyone replying after this owes dessert.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
