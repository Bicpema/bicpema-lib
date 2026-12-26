import { describe, it, expect } from "vitest";
import {
  drawWaveMachineStand,
  WAVE_MACHINE_STAND_IMAGE_URL
} from "../../src/components/wave-machine-stand.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawWaveMachineStand", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawWaveMachineStand(p, image, 10, 20, 70, 277);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 70, 277],
      ["pop"]
    ]);
  });

  it("ウェーブマシンの支柱の画像のURLを公開する", () => {
    expect(WAVE_MACHINE_STAND_IMAGE_URL).toContain("stopper.png");
  });
});
