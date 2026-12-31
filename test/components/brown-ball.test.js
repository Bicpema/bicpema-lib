import { describe, it, expect } from "vitest";
import {
  drawBrownBall,
  BROWN_BALL_IMAGE_URL
} from "../../src/components/brown-ball.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawBrownBall", () => {
  it("中心を基準に指定した直径で描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawBrownBall(p, image, 200, 150, 40);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CENTER],
      ["image", image, 200, 150, 40, 40],
      ["pop"]
    ]);
  });

  it("茶色の球の画像のURLを公開する", () => {
    expect(BROWN_BALL_IMAGE_URL).toContain("brown-ball.png");
  });
});
