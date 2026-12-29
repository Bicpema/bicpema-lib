import {
  CSS_COLORS,
  FONT_FAMILIES,
  FONT_WEIGHTS,
  RADII,
  SPACING,
  TEXT_SIZES
} from "@bicpema/lib/tokens/design-tokens.js";

export default {
  title: "デザイントークン",
  parameters: { layout: "padded" }
};

/**
 * 生成された定数のキー（camelCase）を、DESIGN.mdやCSSで使う名前（ハイフン区切り）に戻す。
 * @param {string} key - 定数のキー
 * @returns {string} トークン名
 */
function toTokenName(key) {
  return key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

/**
 * 1行が「名前・値・見本」の表を作る。
 * @param {Array<{ key: string, value: string, sample: HTMLElement }>} rows - 表の行
 * @returns {HTMLTableElement} 表
 */
function renderTable(rows) {
  const table = document.createElement("table");
  table.className = "border-collapse text-sm text-neutral-900";
  const header = table.createTHead().insertRow();
  for (const label of ["名前", "値", "見本"]) {
    const cell = document.createElement("th");
    cell.className = "border-b border-neutral-300 px-3 py-2 text-left";
    cell.textContent = label;
    header.append(cell);
  }
  const body = table.createTBody();
  for (const { key, value, sample } of rows) {
    const row = body.insertRow();
    for (const content of [toTokenName(key), value, sample]) {
      const cell = row.insertCell();
      cell.className = "border-b border-neutral-200 px-3 py-2 align-middle";
      cell.append(content);
    }
  }
  return table;
}

/**
 * インラインスタイルを指定した見本の要素を作る。
 * トークンの値を直接指定するため、Tailwindのクラス生成の有無に左右されない。
 * @param {Partial<CSSStyleDeclaration>} style - 見本に適用するスタイル
 * @param {string} [text] - 見本の文字列
 * @returns {HTMLDivElement} 見本の要素
 */
function createSample(style, text = "") {
  const sample = document.createElement("div");
  Object.assign(sample.style, style);
  sample.textContent = text;
  return sample;
}

/** 色の一覧。半透明の色が分かるように、市松模様の上に表示する。 */
export const Colors = {
  name: "色",
  render: () =>
    renderTable(
      Object.entries(CSS_COLORS).map(([key, value]) => {
        const sample = createSample({
          width: "96px",
          height: "32px",
          border: "1px solid #ccc",
          background:
            "repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0 / 16px 16px"
        });
        sample.append(createSample({ height: "100%", backgroundColor: value }));
        return { key, value, sample };
      })
    )
};

/** 文字サイズの一覧。太さとフォントは、定義があるトークンだけに適用する。 */
export const Typography = {
  name: "文字",
  render: () => {
    /** @type {Record<string, number>} */
    const weights = FONT_WEIGHTS;
    /** @type {Record<string, string>} */
    const families = FONT_FAMILIES;
    return renderTable(
      Object.entries(TEXT_SIZES).map(([key, size]) => {
        const weight = weights[key];
        const family = families[key];
        const value = [`${size}px`, weight && `太さ ${weight}`, family]
          .filter(Boolean)
          .join(" / ");
        const sample = createSample(
          {
            fontSize: `${size}px`,
            fontWeight: weight ? String(weight) : "",
            fontFamily: family ?? ""
          },
          "速度 v = 9.8 m/s"
        );
        return { key, value, sample };
      })
    );
  }
};

/** 余白と寸法の一覧。見本の横幅が値を表す。 */
export const Spacing = {
  name: "余白",
  render: () =>
    renderTable(
      Object.entries(SPACING).map(([key, size]) => ({
        key,
        value: `${size}px`,
        sample: createSample({
          width: `${size}px`,
          height: "16px",
          backgroundColor: CSS_COLORS.primary
        })
      }))
    )
};

/** 角丸の一覧。 */
export const Radius = {
  name: "角丸",
  render: () =>
    renderTable(
      Object.entries(RADII).map(([key, radius]) => ({
        key,
        value: `${radius}px`,
        sample: createSample({
          width: "96px",
          height: "48px",
          borderRadius: `${radius}px`,
          backgroundColor: CSS_COLORS.primary
        })
      }))
    )
};
