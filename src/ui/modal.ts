interface InitModalOptions {
  /** モーダルを開く要素のCSSセレクタ（複数要素にマッチしてよい） */
  openSelectors: string;
  /** モーダル本体のCSSセレクタ（単一要素） */
  modalSelector: string;
  /** モーダルを閉じる要素のCSSセレクタ（複数要素にマッチしてよい） */
  closeSelectors: string;
  /**
   * 閉じるボタン・背景クリック・Escapeキーのいずれでモーダルが
   * 閉じられた場合にも呼び出されるコールバック（設定値の反映など、閉じる操作に紐づく処理を行いたい場合に指定する）
   */
  onClose?: () => void;
}

/**
 * initModal
 *
 * Bootstrap JSのモーダル（data-bs-toggle="modal"等）の代替。
 * TailwindCSSへの移行に伴い、新規ライブラリを追加せず素のJSで
 * モーダルの開閉を行うための共通ユーティリティ。
 * モーダル要素はTailwindの"hidden"クラスで表示/非表示を切り替える想定。
 */
export function initModal({
  openSelectors,
  modalSelector,
  closeSelectors,
  onClose
}: InitModalOptions): void {
  const modal = document.querySelector(modalSelector);
  if (!modal) return;

  /**
   * モーダルの表示・非表示を切り替え、aria-hidden属性を同期する。
   * @param isHidden - モーダルを非表示にする場合は `true`
   */
  const setModalVisibility = (isHidden: boolean) => {
    modal.classList.toggle("hidden", isHidden);
    modal.setAttribute("aria-hidden", String(isHidden));
  };
  /** モーダルを表示する。 */
  const open = () => setModalVisibility(false);
  /** モーダルを非表示にし、`onClose` コールバックを呼び出す。 */
  const close = () => {
    setModalVisibility(true);
    onClose?.();
  };

  setModalVisibility(modal.classList.contains("hidden"));

  document.querySelectorAll(openSelectors).forEach((el) => {
    el.addEventListener("click", open);
  });
  document.querySelectorAll(closeSelectors).forEach((el) => {
    el.addEventListener("click", close);
  });
  // モーダル背景（オーバーレイ部分）のクリックでも閉じる
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) close();
  });
}
