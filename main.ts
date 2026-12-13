import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// One-line product review of being human, closing with its star rating.
// The rating is the punchline: the reviewer blames the restaurant for
// a cringe moment that was entirely the reviewer's own doing.
const review =
  "Being human: the waiter said, 'Enjoy your meal,' I said, 'You too,' so the restaurant gets ★☆☆☆☆";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return isAbsolute(fromEnv) ? fromEnv : resolve(fromEnv);
  }
  if (existsSync("/output")) {
    return "/output";
  }
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir && botDir.length > 0) {
    return isAbsolute(botDir) ? botDir : resolve(botDir);
  }
  return process.cwd();
}

// Gate guard: one sentence, at most 25 words, 1 to 180 characters.
const wordCount = review.split(" ").filter((word) => word.length > 0).length;
if (review.length < 1 || review.length > 180 || wordCount > 25) {
  throw new Error("review outside the gate: " + wordCount + " words, " + review.length + " characters");
}

const directory = outputDirectory();
mkdirSync(directory, { recursive: true });
const newline = String.fromCharCode(10);
writeFileSync(join(directory, "entry.txt"), review + newline, "utf8");
console.log(review);
