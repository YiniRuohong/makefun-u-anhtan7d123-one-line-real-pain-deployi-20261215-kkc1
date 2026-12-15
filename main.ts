import assert from "node:assert";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

async function main(): Promise<void> {
  const output = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

  assert.ok(SENTENCE === SENTENCE.trimEnd(), "entry must have no trailing whitespace");
  assert.ok(SENTENCE.length >= 1 && SENTENCE.length <= 199, `entry must be 1-199 characters, got ${SENTENCE.length}`);

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, SENTENCE + "\n", "utf8");
  console.log(`wrote ${SENTENCE.length} chars to ${output}`);
}

await main();