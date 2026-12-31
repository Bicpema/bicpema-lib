import { describe, it, expect } from "vitest";
import {
  drawGasBurner,
  GAS_BURNER_IMAGE_URL
} from "../../src/components/gas-burner.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawGasBurner", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawGasBurner(p, image, 140, 50, 82, 200);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 140, 50, 82, 200],
      ["pop"]
    ]);
  });

  it("ガスバーナーの画像のURLを公開する", () => {
    expect(GAS_BURNER_IMAGE_URL).toContain("gas-burner.png");
  });
});
