import { describe, it, expect } from "vitest";
import {
  drawBuoyantCylinder,
  BUOYANT_CYLINDER_IMAGE_URL
} from "../../src/components/buoyant-cylinder.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawBuoyantCylinder", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawBuoyantCylinder(p, image, 10, 20, 100, 50);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 50],
      ["pop"]
    ]);
  });

  it("浮力の円柱の画像のURLを公開する", () => {
    expect(BUOYANT_CYLINDER_IMAGE_URL).toContain("buoyant-object.png");
  });
});
