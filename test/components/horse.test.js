// cspell:ignore ELK
import { describe, it, expect } from "vitest";
import { drawHorse, HORSE_IMAGE_URL } from "../../src/components/horse.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawHorse", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawHorse(p, image, 10, 20, 265, 200);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 265, 200],
      ["pop"]
    ]);
  });

  it("馬の画像のURLを公開する", () => {
    expect(HORSE_IMAGE_URL).toContain("horse.jpg");
  });
});
