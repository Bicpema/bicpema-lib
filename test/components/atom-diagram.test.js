import { describe, it, expect } from "vitest";
import {
  drawAtomDiagram,
  ATOM_DIAGRAM_IMAGE_URL
} from "../../src/components/atom-diagram.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawAtomDiagram", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawAtomDiagram(p, image, 10, 20, 400, 136);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 400, 136],
      ["pop"]
    ]);
  });

  it("原子の図の画像のURLを公開する", () => {
    expect(ATOM_DIAGRAM_IMAGE_URL).toContain("atom-image.png");
  });
});
