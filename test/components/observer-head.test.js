import { describe, it, expect } from "vitest";
import {
  drawObserverHead,
  OBSERVER_HEAD_IMAGE_URL
} from "../../src/components/observer-head.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawObserverHead", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawObserverHead(p, image, 360, 130, 40, 40);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 360, 130, 40, 40],
      ["pop"]
    ]);
  });

  it("観察者の横顔の画像のURLを公開する", () => {
    expect(OBSERVER_HEAD_IMAGE_URL).toContain("headImg.png");
  });
});
