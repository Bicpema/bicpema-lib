import { describe, it, expect } from "vitest";
import {
  drawBuilding,
  BUILDING_IMAGE_URL
} from "../../src/components/building.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawBuilding", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawBuilding(p, image, 10, 20, 300, 100);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 300, 100],
      ["pop"]
    ]);
  });

  it("ビルの画像のURLを公開する", () => {
    expect(BUILDING_IMAGE_URL).toContain("tall-building.png");
  });
});
