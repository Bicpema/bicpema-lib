import { describe, it, expect } from "vitest";
import {
  drawCalorimeter,
  CALORIMETER_IMAGE_URL
} from "../../src/components/calorimeter.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawCalorimeter", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawCalorimeter(p, image, 100, 20, 170, 250);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 100, 20, 170, 250],
      ["pop"]
    ]);
  });

  it("熱量計の画像のURLを公開する", () => {
    expect(CALORIMETER_IMAGE_URL).toContain("stirring-vessel.png");
  });
});
