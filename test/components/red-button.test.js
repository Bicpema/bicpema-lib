import { describe, it, expect } from "vitest";
import {
  drawRedButton,
  RED_BUTTON_IMAGE_URL
} from "../../src/components/red-button.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawRedButton", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawRedButton(p, image, 10, 20, 100, 100);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 100],
      ["pop"]
    ]);
  });

  it("赤いボタンの画像のURLを公開する", () => {
    expect(RED_BUTTON_IMAGE_URL).toContain("red-button.png");
  });
});
