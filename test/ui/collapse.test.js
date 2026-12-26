// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from "vitest";
import { initCollapse } from "../../src/ui/collapse.js";

/**
 * @param {string} id - 要素のid
 * @returns {HTMLElement} 要素
 */
const byId = (id) => /** @type {HTMLElement} */ (document.getElementById(id));

beforeEach(() => {
  document.body.innerHTML = "";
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
