import { describe, it, expect } from "vitest";
import { drawWeight, WEIGHT_IMAGE_URL } from "../../src/components/weight.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawWeight", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawWeight(p, image, 10, 20, 100, 80);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 80],
      ["pop"]
    ]);
  });

  it("おもりの画像のURLを公開する", () => {
    expect(WEIGHT_IMAGE_URL).toContain("weight.png");
  });
});
