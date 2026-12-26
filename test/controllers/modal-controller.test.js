// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  initModal,
  initCollapse,
  initTabs,
  initOffcanvas
} from "../../src/bicpema-modal-controller.js";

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

describe("initCollapse", () => {
  it("すべてのトグルでhiddenとaria-expandedを切り替える", () => {
    document.body.innerHTML = `
      <button class="t" id="t1"></button>
      <button class="t" id="t2"></button>
      <div id="target" class="hidden"></div>`;
    initCollapse({ toggleSelectors: ".t", targetSelector: "#target" });
    expect(byId("t1").getAttribute("aria-expanded")).toBe("false");
    byId("t2").click();
    expect(byId("target").classList.contains("hidden")).toBe(false);
    expect(byId("t1").getAttribute("aria-expanded")).toBe("true");
    byId("t1").click();
    expect(byId("target").classList.contains("hidden")).toBe(true);
  });
});

describe("initTabs", () => {
  it("クリックしたタブと対応するペインだけをアクティブにする", () => {
    document.body.innerHTML = `
      <ul class="nav-tabs" id="list">
        <a class="nav-link" href="#a" aria-current="page"></a>
        <a class="nav-link active" id="own" href="#b"></a>
      </ul>
      <div id="a"></div><div id="b"></div>`;
    initTabs({ tabSelector: ".nav-link" });
    const [first, second] = document.querySelectorAll(".nav-link");
    expect(byId("list").getAttribute("role")).toBe("tablist");
    expect(first.id).toBe("aTab");
    expect(second.id).toBe("own");
    expect(second.getAttribute("aria-selected")).toBe("true");
    expect(byId("a").hidden).toBe(true);

    const event = new MouseEvent("click", { cancelable: true });
    first.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(first.getAttribute("role")).toBe("tab");
    expect(first.getAttribute("aria-selected")).toBe("true");
    expect(first.getAttribute("tabindex")).toBe("0");
    expect(first.getAttribute("aria-controls")).toBe("a");
    expect(first.hasAttribute("aria-current")).toBe(false);
    expect(first.classList.contains("active")).toBe(true);
    expect(second.getAttribute("tabindex")).toBe("-1");
    expect(byId("a").getAttribute("role")).toBe("tabpanel");
    expect(byId("a").getAttribute("aria-labelledby")).toBe("aTab");
    expect(byId("a").hidden).toBe(false);
    expect(byId("b").hidden).toBe(true);
    expect(byId("b").classList.contains("hidden")).toBe(true);
  });

  it("対応するペインがないタブでも切り替えられる", () => {
    document.body.innerHTML = `<a class="nav-link" href="/x"></a>`;
    initTabs({ tabSelector: ".nav-link" });
    const tab = /** @type {Element} */ (document.querySelector(".nav-link"));
    expect(tab.getAttribute("aria-selected")).toBe("true");
    expect(tab.hasAttribute("aria-controls")).toBe(false);
  });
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
});
