import { describe, it, expect } from "vitest";
import { drawBook, BOOK_IMAGE_URL } from "../../src/components/book.js";
import { createRecordingP } from "../helpers/recordingP.js";

describe("drawBook", () => {
  it("左上を基準に指定した範囲へ描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    const image = /** @type {any} */ ("image");
    drawBook(p, image, 10, 20, 100, 50);
    expect(calls).toEqual([
      ["push"],
      ["imageMode", p.CORNER],
      ["image", image, 10, 20, 100, 50],
      ["pop"]
    ]);
  });

  it("本の画像のURLを公開する", () => {
    expect(BOOK_IMAGE_URL).toContain("book-2.png");
  });
});
