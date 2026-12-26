import { addClickListeners } from "../utils/events.js";

interface InitCollapseOptions {
  /** トグルする要素のCSSセレクタ（複数要素にマッチしてよい） */
  toggleSelectors: string;
  /** 表示/非表示を切り替える対象のCSSセレクタ（単一要素） */
  targetSelector: string;
}

/**
 * initCollapse
 *
 * Bootstrap JSのcollapse（data-bs-toggle="collapse"等）の代替。
 * 1つのトグル要素のクリックで、対象要素の表示/非表示（Tailwindの
 * "hidden"クラス）を切り替える。開閉アニメーションは行わない。
 */
export function initCollapse({
  toggleSelectors,
  targetSelector
}: InitCollapseOptions): void {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const toggles = document.querySelectorAll(toggleSelectors);
  /** 対象要素の表示状態に合わせて、トグル要素のaria-expanded属性を更新する。 */
  const syncExpandedState = () => {
    const isExpanded = !target.classList.contains("hidden");
    toggles.forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(isExpanded));
    });
  };

  syncExpandedState();

  addClickListeners(toggles, () => {
    target.classList.toggle("hidden");
    syncExpandedState();
  });
}
