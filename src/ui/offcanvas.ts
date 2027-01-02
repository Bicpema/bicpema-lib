import { addClickListeners, closeOnEscape } from "../utils/events.js";

interface InitOffcanvasOptions {
  /** 開く要素のCSSセレクタ（複数要素にマッチしてよい） */
  openSelectors: string;
  /** 対象要素のCSSセレクタ（単一要素） */
  offcanvasSelector: string;
  /** 閉じる要素のCSSセレクタ（複数要素にマッチしてよい） */
  closeSelectors: string;
}

/**
 * initOffcanvas
 *
 * Bootstrap JSのoffcanvas（data-bs-toggle="offcanvas"等）の代替。
 * 対象要素に"is-open"クラスを付け外しすることで表示/非表示を
 * 切り替える。閉じる要素・パネルの外側のクリックとEscapeキーで閉じる。
 * スライドイン等の見た目は呼び出し側のCSSで
 * ".offcanvas" / ".offcanvas.is-open" を定義しておく想定。
 */
export function initOffcanvas({
  openSelectors,
  offcanvasSelector,
  closeSelectors
}: InitOffcanvasOptions): void {
  const panel = document.querySelector(offcanvasSelector);
  if (!panel) return;

  const toggles = document.querySelectorAll(openSelectors);
  /**
   * オフキャンバスの開閉状態を切り替え、パネルとトグル要素のaria属性を同期する。
   * @param isOpen - パネルを開く場合は `true`
   */
  const syncOpenState = (isOpen: boolean) => {
    panel.classList.toggle("is-open", isOpen);
    panel.setAttribute("aria-hidden", String(!isOpen));
    toggles.forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(isOpen));
      if (panel.id) {
        toggle.setAttribute("aria-controls", panel.id);
      }
    });
  };
  /** オフキャンバスを開く。 */
  const open = () => syncOpenState(true);
  /** オフキャンバスを閉じる。 */
  const close = () => syncOpenState(false);

  syncOpenState(panel.classList.contains("is-open"));

  addClickListeners(toggles, open);
  addClickListeners(document.querySelectorAll(closeSelectors), close);
  // パネルの外側のクリックでも閉じる。クリック処理でパネル内の要素がDOMから
  // 外れても内側と判定できるように、イベント発生時の経路で調べる
  document.addEventListener("click", (event) => {
    if (!panel.classList.contains("is-open")) return;
    const path = event.composedPath();
    const isInside = path.includes(panel);
    const isToggle = Array.from(toggles).some((toggle) =>
      path.includes(toggle)
    );
    if (!isInside && !isToggle) close();
  });
  closeOnEscape(() => panel.classList.contains("is-open"), close);
}
