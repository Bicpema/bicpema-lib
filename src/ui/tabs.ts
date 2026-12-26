/**
 * タブ要素のhref属性（例: "#paneId"）から対象のペイン要素を取得する。
 * @param tab - タブ（トリガー）要素
 */
function getPane(tab: Element): HTMLElement | null {
  const paneSelector = tab.getAttribute("href");
  if (!paneSelector?.startsWith("#")) return null;
  return document.querySelector(paneSelector);
}

/**
 * タブ要素のrole・aria属性とactive状態を設定する。
 * ペインにidがありタブにidがない場合は、`aria-labelledby`で参照できるようidを付与する。
 * @param tab - タブ要素
 * @param pane - 対応するペイン要素
 * @param isActive - アクティブにする場合は `true`
 */
function setTabState(
  tab: Element,
  pane: HTMLElement | null,
  isActive: boolean
): void {
  if (pane?.id && !tab.id) {
    tab.id = `${pane.id}Tab`;
  }
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-selected", String(isActive));
  tab.setAttribute("tabindex", isActive ? "0" : "-1");
  tab.removeAttribute("aria-current");
  if (pane?.id) {
    tab.setAttribute("aria-controls", pane.id);
  }
  tab.classList.toggle("active", isActive);
}

/**
 * ペイン要素のrole・aria属性と表示状態を設定する。
 * @param pane - ペイン要素
 * @param tab - 対応するタブ要素
 * @param isActive - 表示する場合は `true`
 */
function setPaneState(
  pane: HTMLElement,
  tab: Element,
  isActive: boolean
): void {
  if (pane.id) {
    pane.setAttribute("role", "tabpanel");
    pane.setAttribute("aria-labelledby", tab.id);
  }
  pane.classList.toggle("hidden", !isActive);
  pane.hidden = !isActive;
}

interface InitTabsOptions {
  /** タブ（トリガー）要素のCSSセレクタ（複数要素にマッチしてよい、各要素はhref="#paneId"を持つ） */
  tabSelector: string;
}

/**
 * initTabs
 *
 * Bootstrap JSのタブ（data-bs-toggle="tab"等）の代替。
 * タブ要素（トリガー）のhref属性（例: "#paneId"）で対象のペインを
 * 特定し、クリックされたタブとそれに対応するペインのみを表示する。
 * タブの見た目（active状態）は呼び出し側のCSSで
 * ".nav-link" / ".nav-link.active" を定義しておく想定。
 */
export function initTabs({ tabSelector }: InitTabsOptions): void {
  const tabs = Array.from(document.querySelectorAll(tabSelector));
  if (tabs.length === 0) return;

  tabs.forEach((tab) => {
    tab.closest(".nav-tabs")?.setAttribute("role", "tablist");
  });

  /**
   * 指定したタブをアクティブにし、対応するペインのみを表示する。あわせて各タブ・ペインのrole・aria属性を設定する。
   * @param activeTab - アクティブにするタブ要素
   */
  const activate = (activeTab: Element) => {
    tabs.forEach((tab) => {
      const pane = getPane(tab);
      const isActive = tab === activeTab;
      setTabState(tab, pane, isActive);
      if (pane) setPaneState(pane, tab, isActive);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", (event) => {
      event.preventDefault();
      activate(tab);
    });
  });

  activate(tabs.find((tab) => tab.classList.contains("active")) ?? tabs[0]);
}
