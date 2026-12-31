import { describe, it, expect } from "vitest";
import { placeOnCanvas } from "../../src/canvas/canvas-overlay.js";

describe("placeOnCanvas", () => {
  const rect = { x: 10, y: 20, width: 100, height: 50 };

  it("canvasの位置と倍率に合わせて要素を配置する", () => {
    const canvas = /** @type {any} */ ({ offsetLeft: 5, offsetTop: 6 });
    const element = /** @type {any} */ ({ style: {} });
    placeOnCanvas(canvas, element, rect, 2);
    expect(element.style).toEqual({
      left: "25px",
      top: "46px",
      width: "200px",
      height: "100px"
    });
  });

  it("原点の位置をずらせる", () => {
    const canvas = /** @type {any} */ ({ offsetLeft: 0, offsetTop: 0 });
    const element = /** @type {any} */ ({ style: {} });
    placeOnCanvas(canvas, element, rect, 1, { x: 3, y: 4 });
    expect(element.style.left).toBe("13px");
    expect(element.style.top).toBe("24px");
  });
});
