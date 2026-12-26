import { describe, it, expect } from "vitest";
import {
  drawLensObject,
  CANDLE_IMAGE_URL,
  LETTER_F_IMAGE_URL,
  LED_IMAGE_URL
} from "../../src/components/lens-object.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawLensObject", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawLensObject(p, image, 10, 20, 100, 50);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 50],
      ["pop"]
    ]);
  });

  it("レンズの物体の画像のURLを公開する", () => {
    expect(CANDLE_IMAGE_URL).toContain("candleImg.png");
    expect(LETTER_F_IMAGE_URL).toContain("fImg.png");
    expect(LED_IMAGE_URL).toContain("ledImg.png");
  });
});
