/**
 * 複数の要素へ同じ"click"ハンドラを登録する。
 * @param elements - 登録先の要素
 * @param handler - クリック時の処理
 */
export function addClickListeners(
  elements: NodeListOf<Element>,
  handler: () => void
): void {
  elements.forEach((el) => {
    el.addEventListener("click", handler);
  });
}

/**
 * 対象が開いている間にEscapeキーが押されたら閉じる。
 * @param isOpen - 対象が開いているかを返す関数
 * @param close - 対象を閉じる処理
 */
export function closeOnEscape(isOpen: () => boolean, close: () => void): void {
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) close();
  });
}
