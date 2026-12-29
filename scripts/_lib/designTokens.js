// DESIGN.mdのトークンからCSSとTypeScriptの定義を生成する処理。
// ファイルの書き出しは scripts/generate-tokens.js が担う。

import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { format, resolveConfig } from "prettier";

/** 生成物のパス（リポジトリのルートからの相対パス） */
export const TOKEN_CSS_PATH = "src/css/tokens.css";
export const TOKEN_TS_PATH = "src/tokens/design-tokens.ts";

const HEADER =
  "このファイルはDESIGN.mdから生成しています。直接編集せず、`npm run build:tokens`で更新してください。";

/**
 * 公式CLIの`export --format css-tailwind`でDESIGN.mdを変換する。
 * @param {string} rootDir リポジトリのルート
 * @returns {Array<[string, string, string]>} [名前空間, トークン名, 値]の一覧
 */
function exportTokens(rootDir) {
  // パッケージがNode.js向けの入口を公開していないため、CLIのファイルを直接指定する
  const cli = join(rootDir, "node_modules/@google/design.md/dist/index.js");
  const output = execFileSync(
    process.execPath,
    [cli, "export", "--format", "css-tailwind", join(rootDir, "DESIGN.md")],
    { encoding: "utf-8" }
  );
  const pattern =
    /^\s*--(color|font-weight|font|text|radius|spacing)-([\w-]+):\s*(.+);$/gm;
  return Array.from(output.matchAll(pattern), (match) => [
    match[1],
    match[2],
    match[3]
  ]);
}

/**
 * 6桁または8桁の16進カラーコードを0〜255の数値の配列に変換する。
 * @param {string} hex
 * @returns {number[]}
 */
function toChannels(hex) {
  if (!/^#(?:[0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) {
    throw new Error(`色を解釈できませんでした: ${hex}`);
  }
  return (hex.slice(1).match(/../g) ?? []).map((pair) => parseInt(pair, 16));
}

/**
 * 0〜255の数値の配列をCSSの`rgb()`・`rgba()`表記に変換する。
 * @param {number[]} channels
 * @returns {string}
 */
function toCssColor([r, g, b, a]) {
  if (a === undefined) return `rgb(${r}, ${g}, ${b})`;
  return `rgba(${r}, ${g}, ${b}, ${Number((a / 255).toFixed(3))})`;
}

/**
 * ハイフン区切りの名前をcamelCaseに変換する。
 * @param {string} name
 * @returns {string}
 */
function toCamelCase(name) {
  return name.replace(/-(\w)/g, (_match, char) => char.toUpperCase());
}

/**
 * TypeScriptの定数の定義を組み立てる。
 * @param {string} name 定数名
 * @param {string} description ドキュメントコメント
 * @param {Array<[string, unknown]>} entries
 * @returns {string}
 */
function renderConstant(name, description, entries) {
  const object = Object.fromEntries(
    entries.map(([key, value]) => [toCamelCase(key), value])
  );
  return `/** ${description} */\nexport const ${name} = ${JSON.stringify(object)} as const;\n`;
}

/**
 * DESIGN.mdから生成物の内容を組み立てる。
 * @param {string} rootDir リポジトリのルート
 * @returns {Promise<Record<string, string>>} 相対パスをキー、内容を値とするオブジェクト
 */
export async function generateTokenFiles(rootDir) {
  const tokens = exportTokens(rootDir);
  /**
   * 指定した名前空間のトークンを[名前, 値]の一覧で返す。
   * @param {string} namespace
   * @returns {Array<[string, string]>}
   */
  const pick = (namespace) =>
    tokens
      .filter(([ns]) => ns === namespace)
      .map(([, name, value]) => [name, value]);

  // Tailwind標準のmax-w-lgや、利用側の--color-primaryなどと衝突しないよう接頭辞を付ける
  const css = `/* ${HEADER} */\n@theme {\n${tokens
    .map(([ns, name, value]) => `--${ns}-bicpema-${name}: ${value};`)
    .join("\n")}\n}\n`;

  const colors = pick("color").map(
    ([name, value]) =>
      /** @type {[string, number[]]} */ ([name, toChannels(value)])
  );
  /** @param {string} namespace @returns {Array<[string, number]>} pxの数値 */
  const pixels = (namespace) =>
    pick(namespace).map(([name, value]) => [name, Number.parseFloat(value)]);

  const ts = [
    `// ${HEADER}\n`,
    renderConstant(
      "COLOR_CHANNELS",
      "色（0〜255のRGB。半透明の色は4つ目がアルファ値）。`p.color()`に渡す",
      colors
    ),
    renderConstant(
      "CSS_COLORS",
      "色（CSSの`rgb()`・`rgba()`表記）",
      colors.map(([name, channels]) => [name, toCssColor(channels)])
    ),
    renderConstant("TEXT_SIZES", "文字サイズ（px）", pixels("text")),
    renderConstant(
      "FONT_FAMILIES",
      "フォント",
      pick("font").map(([name, value]) => [name, value.replaceAll('"', "")])
    ),
    renderConstant(
      "FONT_WEIGHTS",
      "文字の太さ",
      pick("font-weight").map(([name, value]) => [name, Number(value)])
    ),
    renderConstant("RADII", "角丸の半径（px）", pixels("radius")),
    renderConstant("SPACING", "余白と寸法（px）", pixels("spacing"))
  ].join("\n");

  const contents = [
    [TOKEN_CSS_PATH, css],
    [TOKEN_TS_PATH, ts]
  ];
  const formatted = await Promise.all(
    contents.map(async ([path, content]) => {
      const filepath = join(rootDir, path);
      const config = await resolveConfig(filepath);
      return [path, await format(content, { ...config, filepath })];
    })
  );
  return Object.fromEntries(formatted);
}
