import { describe, it, expect } from "vitest";
import {
  drawCart,
  SIMPLE_TROLLEY_IMAGE_URL,
  REAL_TROLLEY_IMAGE_URL
} from "../../src/components/cart.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawCart", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawCart(p, image, 10, 20, 300, 100);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 300, 100],
      ["pop"]
    ]);
  });

  it("台車の画像のURLを公開する", () => {
    expect(SIMPLE_TROLLEY_IMAGE_URL).toContain("simple-trolley.png");
    expect(REAL_TROLLEY_IMAGE_URL).toContain("real-trolley.png");
  });
});
