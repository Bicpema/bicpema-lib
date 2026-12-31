import { describe, it, expect } from "vitest";
import { iconLabelHtml } from "../../src/ui/button-icon.js";
import { renderPlayControls } from "../../src/vite/ui-tags.js";

describe("iconLabelHtml", () => {
  it.each(["arrow-clockwise", "bar-chart-fill", "pause-fill", "play-fill"])(
    "%sのSVGと文言を返す",
    (name) => {
      const html = iconLabelHtml(/** @type {any} */ (name), "開始");

      expect(html).toMatch(/^<svg [\s\S]*<\/svg> 開始$/);
      expect(html).toContain(`bi-${name}`);
      expect(html).toContain('aria-hidden="true"');
    }
  );

  it("ビルド時に展開するボタンと同じクラスを付ける", () => {
    const iconClass = "inline-block h-[1em] w-[1em] align-[-0.125em]";

    expect(renderPlayControls({ mode: "reset" })).toContain(iconClass);
    expect(iconLabelHtml("play-fill", "")).toContain(iconClass);
  });
});
