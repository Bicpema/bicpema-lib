import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { generateTokenFiles } from "../scripts/_lib/designTokens.js";

const rootDir = resolve(import.meta.dirname, "..");

describe("デザイントークンの生成物", () => {
  it("DESIGN.mdと一致する（差分がある場合は npm run build:tokens を実行する）", async () => {
    const files = await generateTokenFiles(rootDir);
    for (const [path, content] of Object.entries(files)) {
      expect(readFileSync(join(rootDir, path), "utf-8")).toBe(content);
    }
  });
});
