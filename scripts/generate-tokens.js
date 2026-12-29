// DESIGN.mdのトークンから src/css/tokens.css と src/tokens/design-tokens.ts を生成する。

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { generateTokenFiles } from "./_lib/designTokens.js";

const rootDir = resolve(import.meta.dirname, "..");
const files = await generateTokenFiles(rootDir);
for (const [path, content] of Object.entries(files)) {
  const filepath = join(rootDir, path);
  mkdirSync(dirname(filepath), { recursive: true });
  writeFileSync(filepath, content);
  console.log(`生成しました: ${path}`);
}
