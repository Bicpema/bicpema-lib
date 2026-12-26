// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { initModal } from "../../src/ui/modal.js";

/**
 * @param {string} id - 要素のid
 * @returns {HTMLElement} 要素
 */
const byId = (id) => /** @type {HTMLElement} */ (document.getElementById(id));

/** Escapeキーを押す */
const pressEscape = () =>
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("initModal", () => {
  /** @returns {any} onCloseのモック */
  function setup() {
    document.body.innerHTML = `
      <button class="open" id="open1"></button>
      <button class="open" id="open2"></button>
      <div id="modal" class="hidden">
        <div id="panel">
          <button class="close" id="close1"></button>
          <button class="close" id="close2"></button>
        </div>
      </div>`;
    const onClose = vi.fn();
    initModal({
      openSelectors: ".open",
      modalSelector: "#modal",
      closeSelectors: ".close",
      onClose
    });
    return onClose;
  }

  it("開閉要素のすべてでaria-hiddenを同期して切り替える", () => {
    const onClose = setup();
    expect(byId("modal").getAttribute("aria-hidden")).toBe("true");
    for (const [open, close] of [
      ["open1", "close1"],
      ["open2", "close2"]
    ]) {
      byId(open).click();
      expect(byId("modal").classList.contains("hidden")).toBe(false);
      expect(byId("modal").getAttribute("aria-hidden")).toBe("false");
      byId(close).click();
      expect(byId("modal").classList.contains("hidden")).toBe(true);
    }
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("背景クリックとEscapeで閉じ、パネル内のクリックや非表示中は無視する", () => {
    const onClose = setup();
    pressEscape();
    expect(onClose).not.toHaveBeenCalled();
    byId("open1").click();
    byId("panel").click();
    expect(onClose).not.toHaveBeenCalled();
    byId("modal").click();
    byId("open1").click();
    pressEscape();
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("モーダルがなければ何もしない", () => {
    expect(() =>
      initModal({
        openSelectors: ".open",
        modalSelector: "#none",
        closeSelectors: ".close"
      })
    ).not.toThrow();
  });
});
