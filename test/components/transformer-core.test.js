import { describe, it, expect } from "vitest";
import {
  drawTransformerCore,
  TRANSFORMER_CORE_IMAGE_URL
} from "../../src/components/transformer-core.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawTransformerCore", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawTransformerCore(p, image, 0, 50, 396, 376);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 0, 50, 396, 376],
      ["pop"]
    ]);
  });

  it("変圧器の鉄心の画像のURLを公開する", () => {
    expect(TRANSFORMER_CORE_IMAGE_URL).toContain("Transformer.png");
  });
});
