import { describe, it, expect } from "vitest";
import {
  drawLens,
  CONVEX_LENS_IMAGE_URL,
  CONCAVE_LENS_IMAGE_URL
} from "../../src/components/lens.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawLens", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawLens(p, image, 10, 20, 100, 50);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 50],
      ["pop"]
    ]);
  });

  it("レンズの画像のURLを公開する", () => {
    expect(CONVEX_LENS_IMAGE_URL).toContain("convexLensImg.png");
    expect(CONCAVE_LENS_IMAGE_URL).toContain("concaveLensImg.png");
  });
});
