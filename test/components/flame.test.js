import { describe, it, expect } from "vitest";
import { drawFlame, FLAME_IMAGE_URL } from "../../src/components/flame.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawFlame", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawFlame(p, image, 10, 20, 100, 80);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 80],
      ["pop"]
    ]);
  });

  it("炎の画像のURLを公開する", () => {
    expect(FLAME_IMAGE_URL).toContain("flame.png");
  });
});
