export default {
  title: "UI/ボタン",
  parameters: { layout: "centered" }
};

/**
 * 3色のボタンを1行に並べる。
 * @param {string} prefix - クラス名の接頭辞
 * @param {string} [extra] - 追加する属性
 * @returns {string} ボタンのHTML
 */
function row(prefix, extra = "") {
  return `<div class="flex gap-2">
    <button type="button" class="${prefix}primary" ${extra}>開始</button>
    <button type="button" class="${prefix}neutral" ${extra}>リセット</button>
    <button type="button" class="${prefix}danger" ${extra}>削除</button>
  </div>`;
}

/**
 * ストーリーのルート要素を作る。
 * @param {string} body - 中に入れるHTML
 * @returns {HTMLElement} ストーリーのルート要素
 */
function render(body) {
  const root = document.createElement("div");
  root.className = "flex flex-col gap-3 bg-white p-4";
  root.innerHTML = body;
  return root;
}

/** 塗り（`.btn-*`）と枠線（`.btn-outline-*`）。 */
export const Default = {
  render: () => render(row("btn-") + row("btn-outline-"))
};

/** `disabled` のボタン。 */
export const Disabled = {
  render: () =>
    render(row("btn-", "disabled") + row("btn-outline-", "disabled"))
};
