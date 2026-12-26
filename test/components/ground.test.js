import { describe, it, expect } from "vitest";
import { drawGround, GROUND_IMAGE_URL } from "../../src/components/ground.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawGround", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawGround(p, image, 0, 250, 400, 50);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 0, 250, 400, 50],
      ["pop"]
    ]);
  });

  it("地面の画像のURLを公開する", () => {
    expect(GROUND_IMAGE_URL).toContain("ground.png");
  });
});
