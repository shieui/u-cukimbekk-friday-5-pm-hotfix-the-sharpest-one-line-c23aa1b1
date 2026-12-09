// Friday 5 PM production hotfix commit message.
//
// The line: a revert of the late-Friday deploy that broke checkout,
// naming the hour that caused the trouble and confirming payments
// are back. Conventional fix(scope): form, no filler, no ticket noise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "fix(checkout): revert 5pm deploy, payments back";

// The gate allows 1-100 characters and exactly one line; refuse to
// emit anything that does not meet it, rather than writing it anyway.
if (LINE.length < 1 || LINE.length > 100 || LINE.includes("\n")) {
  throw new Error("commit line does not satisfy the one-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
