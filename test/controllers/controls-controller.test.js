// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  bindStartStopControls,
  bindToggleControls,
  bindResetControl
} from "../../src/bicpema-controls-controller.js";

/** @returns {any} p.select()だけを持つp5インスタンスのモック */
function createMockP() {
  return {
    select: (/** @type {string} */ selector) => {
      const elt = document.querySelector(selector);
      return elt ? { elt } : null;
    }
  };
}

/**
 * @param {string} id - 要素のid
 * @returns {HTMLElement} 要素
 */
const byId = (id) => /** @type {HTMLElement} */ (document.getElementById(id));

beforeEach(() => {
  document.body.innerHTML = `
    <button id="start"></button>
    <button id="stop" aria-label="止める"></button>
    <button id="toggle">開始</button>
    <button id="reset"></button>`;
});

describe("bindStartStopControls", () => {
  it("未設定のaria-labelだけを補い、clickでハンドラを呼ぶ", () => {
    const handlers = { onStart: vi.fn(), onStop: vi.fn(), onReset: vi.fn() };
    const result = bindStartStopControls(createMockP(), {
      startSelector: "#start",
      stopSelector: "#stop",
      resetSelector: "#reset",
      ...handlers
    });
    expect(result.startButton.elt).toBe(byId("start"));
    expect(result.stopButton.elt).toBe(byId("stop"));
    expect(result.resetButton.elt).toBe(byId("reset"));
    expect(byId("start").getAttribute("aria-label")).toBe("再生");
    expect(byId("stop").getAttribute("aria-label")).toBe("止める");
    expect(byId("reset").getAttribute("aria-label")).toBe("リセット");
    byId("start").click();
    byId("stop").click();
    byId("reset").click();
    expect(handlers.onStart).toHaveBeenCalledTimes(1);
    expect(handlers.onStop).toHaveBeenCalledTimes(1);
    expect(handlers.onReset).toHaveBeenCalledTimes(1);
  });

  it("aria-labelを指定でき、要素がなくても例外にしない", () => {
    const result = bindStartStopControls(createMockP(), {
      startSelector: "#start",
      stopSelector: "#none",
      resetSelector: "#none",
      startAriaLabel: "発射",
      onStart: vi.fn(),
      onStop: vi.fn(),
      onReset: vi.fn()
    });
    expect(byId("start").getAttribute("aria-label")).toBe("発射");
    expect(result.stopButton).toBeNull();
  });
});

describe("bindToggleControls", () => {
  it("トグルには既定のaria-labelを付けない", () => {
    const onToggle = vi.fn();
    const onReset = vi.fn();
    const result = bindToggleControls(createMockP(), {
      toggleSelector: "#toggle",
      resetSelector: "#reset",
      onToggle,
      onReset
    });
    expect(result.toggleButton.elt).toBe(byId("toggle"));
    expect(byId("toggle").hasAttribute("aria-label")).toBe(false);
    expect(byId("reset").getAttribute("aria-label")).toBe("リセット");
    byId("toggle").click();
    byId("reset").click();
    expect(onToggle).toHaveBeenCalledTimes(1);
    expect(onReset).toHaveBeenCalledTimes(1);
  });

  it("toggleAriaLabelとresetAriaLabelを指定できる", () => {
    bindToggleControls(createMockP(), {
      toggleSelector: "#toggle",
      resetSelector: "#reset",
      toggleAriaLabel: "開始/停止",
      resetAriaLabel: "初期化",
      onToggle: vi.fn(),
      onReset: vi.fn()
    });
    expect(byId("toggle").getAttribute("aria-label")).toBe("開始/停止");
    expect(byId("reset").getAttribute("aria-label")).toBe("初期化");
  });
});

describe("bindResetControl", () => {
  it("リセットボタンだけを登録する", () => {
    const onReset = vi.fn();
    const result = bindResetControl(createMockP(), {
      resetSelector: "#reset",
      onReset
    });
    expect(result.resetButton.elt).toBe(byId("reset"));
    expect(byId("reset").getAttribute("aria-label")).toBe("リセット");
    byId("reset").click();
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
