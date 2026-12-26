// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { initTabs } from "../../src/ui/tabs.js";

/**
 * @param {string} id - 要素のid
 * @returns {HTMLElement} 要素
 */
const byId = (id) => /** @type {HTMLElement} */ (document.getElementById(id));

beforeEach(() => {
  document.body.innerHTML = "";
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
