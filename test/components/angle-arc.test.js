import { describe, it, expect } from "vitest";
import { drawAngleArc } from "../../src/components/angle-arc.js";
import { createRecordingP } from "../helpers/recordingP.js";

/**
 * 記録から指定したメソッドの呼び出しを取り出す。
 * @param {unknown[][]} calls
 * @param {string} name
 */
const find = (calls, name) => calls.find(([key]) => key === name);

describe("drawAngleArc", () => {
  it("正の角度は反時計回りの弧とθを描画し、描画状態をpush()/pop()で閉じる", () => {
    const { p, calls } = createRecordingP();
    drawAngleArc(p, 100, 200, Math.PI / 2, 50);
    const mid = -Math.PI / 4;
    expect(calls.filter(([key]) => key !== "color")).toEqual([
      ["push"],
      ["noFill"],
      ["stroke", "color(80,80,80,200)"],
      ["strokeWeight", 1.5],
      ["arc", 100, 200, 100, 100, -Math.PI / 2, 0],
      ["noStroke"],
      ["fill", "color(60,60,60)"],
      ["textSize", 14],
      ["textAlign", p.CENTER, p.CENTER],
      ["text", "θ", 100 + 64 * Math.cos(mid), 200 + 64 * Math.sin(mid)],
      ["pop"]
    ]);
  });

  it("負の角度は0の向きから時計回りの弧を描画する", () => {
    const { p, calls } = createRecordingP();
    drawAngleArc(p, 0, 0, -Math.PI / 2, 50);
    expect(find(calls, "arc")).toEqual(["arc", 0, 0, 100, 100, 0, Math.PI / 2]);
    const text = /** @type {any[]} */ (find(calls, "text"));
    expect(text[3]).toBeGreaterThan(0);
  });

  it("色とラベルを指定できる", () => {
    const { p, calls } = createRecordingP();
    const color = /** @type {any} */ ("red");
    drawAngleArc(p, 0, 0, 1, 50, { color, label: "α" });
    expect(find(calls, "stroke")).toEqual(["stroke", color]);
    expect(find(calls, "fill")).toEqual(["fill", color]);
    expect(find(calls, "text")?.[1]).toBe("α");
  });

  it("ラベルが空文字の場合は弧だけを描画する", () => {
    const { p, calls } = createRecordingP();
    drawAngleArc(p, 0, 0, 1, 50, { label: "" });
    expect(find(calls, "arc")).toBeDefined();
    expect(find(calls, "text")).toBeUndefined();
  });

  it("角度が極端に小さい場合は何も描画しない", () => {
    const { p, calls } = createRecordingP();
    drawAngleArc(p, 0, 0, -0.01, 50);
    expect(calls).toEqual([]);
  });
});
