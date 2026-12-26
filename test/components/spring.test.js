import { describe, it, expect } from "vitest";
import { drawSpring, SPRING_IMAGE_URL } from "../../src/components/spring.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawSpring", () => {
  it("上端の中央を基準に指定した長さで描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawSpring(p, image, 200, 20, 40, 150);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 180, 20, 40, 150],
      ["pop"]
    ]);
  });

  it("ばねの画像のURLを公開する", () => {
    expect(SPRING_IMAGE_URL).toContain("springImg.png");
  });
});
