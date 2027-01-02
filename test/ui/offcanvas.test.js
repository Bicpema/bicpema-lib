// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { initOffcanvas } from "../../src/ui/offcanvas.js";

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

describe("initOffcanvas", () => {
  it("開閉ボタンとEscapeでis-openとaria属性を同期する", () => {
    document.body.innerHTML = `
      <button class="open" id="o1"></button>
      <button class="open" id="o2"></button>
      <div id="panel"><button class="close" id="c1"></button></div>`;
    initOffcanvas({
      openSelectors: ".open",
      offcanvasSelector: "#panel",
      closeSelectors: ".close"
    });
    const panel = byId("panel");
    expect(panel.getAttribute("aria-hidden")).toBe("true");
    expect(byId("o1").getAttribute("aria-controls")).toBe("panel");
    byId("o2").click();
    expect(panel.classList.contains("is-open")).toBe(true);
    expect(byId("o1").getAttribute("aria-expanded")).toBe("true");
    byId("c1").click();
    expect(panel.classList.contains("is-open")).toBe(false);
    byId("o1").click();
    pressEscape();
    expect(panel.classList.contains("is-open")).toBe(false);
  });

  it("パネルの外側のクリックで閉じ、内側のクリックでは閉じない", () => {
    document.body.innerHTML = `
      <button class="open" id="o1"><span id="icon"></span></button>
      <div id="outside"></div>
      <div id="panel"><button id="inside"></button></div>`;
    initOffcanvas({
      openSelectors: ".open",
      offcanvasSelector: "#panel",
      closeSelectors: ".close"
    });
    const panel = byId("panel");
    byId("icon").click();
    expect(panel.classList.contains("is-open")).toBe(true);
    // クリック処理で自身がDOMから外れる要素も内側として扱う
    const inside = byId("inside");
    inside.addEventListener("click", () => inside.remove());
    inside.click();
    expect(panel.classList.contains("is-open")).toBe(true);
    byId("outside").click();
    expect(panel.classList.contains("is-open")).toBe(false);
    expect(panel.getAttribute("aria-hidden")).toBe("true");
    expect(byId("o1").getAttribute("aria-expanded")).toBe("false");
  });
});
