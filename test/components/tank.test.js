import { describe, it, expect } from "vitest";
import {
  drawTank,
  drawTankWaterSurface,
  TANK_IMAGE_URL
} from "../../src/components/tank.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawTank", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawTank(p, image, 10, 20, 300, 100);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 300, 100],
      ["pop"]
    ]);
  });

  it("水槽の画像のURLを公開する", () => {
    expect(TANK_IMAGE_URL).toContain("water-tank.png");
  });
});

describe("drawTankWaterSurface", () => {
  it("元画像の水面の帯を、同じ範囲内の対応する位置へ描き直す", () => {
    const { p, calls } = createRecordingP();
    // 元画像の高さを描画する高さの2倍にして、縮尺の反映を確認する
    const image = /** @type {any} */ ({ width: 800, height: 600 });
    drawTankWaterSurface(p, image, 10, 20, 400, 300);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 164, 400, 12, 0, 288, 800, 24],
      ["pop"]
    ]);
  });
});
