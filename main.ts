import { writeFileSync, mkdirSync } from "node:fs";

// One Word for Monday — a single word to replace Monday.
// "Nova": reads as a proper name, four letters, easy to say and remember
// after one hearing, brisk first-day feel, and slides into any sentence
// where Monday would go ("See you on Nova", "Nova morning", "next Nova").
const WORD = "Nova";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 20 characters.
if (WORD.length < 1 || WORD.length > 20) throw new Error("entry out of gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
console.log(`Wrote ${WORD.length} chars`);
