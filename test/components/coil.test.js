import { describe, it, expect } from "vitest";
import {
  drawCoil,
  COIL1_IMAGE_URL,
  COIL2_IMAGE_URL
} from "../../src/components/coil.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawCoil", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawCoil(p, image, 40, 80, 160, 10);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 40, 80, 160, 10],
      ["pop"]
    ]);
  });

  it("一次コイルの画像のURLを公開する", () => {
    expect(COIL1_IMAGE_URL).toContain("coil-1.png");
  });

  it("二次コイルの画像のURLを公開する", () => {
    expect(COIL2_IMAGE_URL).toContain("coil-2.png");
  });
});
