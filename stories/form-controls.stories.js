export default {
  title: "UI/フォーム部品",
  parameters: { layout: "centered" }
};

/**
 * 設定モーダルの白背景パネルを模した枠に、フォーム部品を並べる。
 * @param {string} body - 枠内に入れるHTML
 * @returns {HTMLElement} ストーリーのルート要素
 */
function render(body) {
  const root = document.createElement("div");
  root.className = "w-[360px] rounded bg-white p-4 text-neutral-900";
  root.innerHTML = body;
  return root;
}

/** `.form-label` と `.form-control`（range・number・select）。設定モーダル内の入力欄の共通スタイル。 */
export const Default = {
  render: () =>
    render(`
      <div class="mb-3">
        <label for="speed" class="form-label">速度</label>
        <input type="range" class="form-control" id="speed" min="0" max="10" value="5" />
      </div>
      <div class="mb-3">
        <label for="mass" class="form-label">質量 [kg]</label>
        <input type="number" class="form-control" id="mass" value="1.5" step="0.1" />
      </div>
      <div>
        <label for="mode" class="form-label">表示モード</label>
        <select class="form-control" id="mode">
          <option>ベクトル</option>
          <option>グラフ</option>
        </select>
      </div>
    `)
};

/** `disabled` の入力欄。 */
export const Disabled = {
  render: () =>
    render(`
      <label for="disabled" class="form-label">固定値</label>
      <input type="number" class="form-control" id="disabled" value="9.8" disabled />
    `)
};

/** `.form-range`（スライダー）と `.form-check`（チェックボックス・ラジオボタン）。 */
export const RangeAndCheck = {
  render: () =>
    render(`
      <label for="gravity" class="form-label">重力加速度</label>
      <input type="range" class="form-range mb-3" id="gravity" min="1" max="20" value="10" />
      <label class="mb-2 flex items-center gap-2">
        <input type="checkbox" class="form-check" checked />
        ベクトルを表示
      </label>
      <label class="mr-4 inline-flex items-center gap-2">
        <input type="radio" class="form-check" name="material" checked />
        アルミニウム
      </label>
      <label class="inline-flex items-center gap-2">
        <input type="radio" class="form-check" name="material" />
        鉄
      </label>
    `)
};

/** `.input-group`。入力欄の前後に見出しや単位を付ける。 */
export const InputGroup = {
  render: () =>
    render(`
      <div class="input-group mb-3">
        <label class="input-group-text" for="length">紐の長さ</label>
        <input type="number" class="form-control" id="length" value="10" />
        <span class="input-group-text">cm</span>
      </div>
      <div class="input-group">
        <label class="input-group-text" for="angle">振れ角度 (°)</label>
        <input type="number" class="form-control" id="angle" value="20" />
      </div>
    `)
};
