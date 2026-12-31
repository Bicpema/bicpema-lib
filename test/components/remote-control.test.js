// cspell:ignore Remocon
import { describe, it, expect } from "vitest";
import {
  drawRemoteControl,
  REFRACTIVE_INDEX_REMOTE_IMAGE_URL,
  ROTATION_ANGLE_REMOTE_IMAGE_URL
} from "../../src/components/remote-control.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawRemoteControl", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawRemoteControl(p, image, 10, 20, 301, 101);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 301, 101],
      ["pop"]
    ]);
  });

  it("リモコンの画像のURLを公開する", () => {
    expect(REFRACTIVE_INDEX_REMOTE_IMAGE_URL).toContain("n-remocon.png");
    expect(ROTATION_ANGLE_REMOTE_IMAGE_URL).toContain("rotate-remocon.png");
  });
});
