// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { applyChartFont } from "../../src/utils/font.js";

describe("applyChartFont", () => {
  afterEach(() => {
    Reflect.deleteProperty(document, "fonts");
  });

  it("既定フォントを指定し、読み込み完了時に全グラフを描き直す", () => {
    const fonts = new EventTarget();
    Object.defineProperty(document, "fonts", {
      value: fonts,
      configurable: true
    });
    const update = vi.fn();
    const Chart = { defaults: { font: {} }, instances: { 0: { update } } };

    applyChartFont(Chart);
    applyChartFont(Chart);
    fonts.dispatchEvent(new Event("loadingdone"));

    expect(Chart.defaults.font).toEqual({
      family: "'BIZ UDPGothic', sans-serif"
    });
    expect(update).toHaveBeenCalledOnce();
    expect(update).toHaveBeenCalledWith("none");
  });
});
