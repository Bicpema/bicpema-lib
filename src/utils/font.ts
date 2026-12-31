import { FONT_FAMILIES } from "../tokens/design-tokens.js";

/** applyChartFont()で再描画を登録済みのChart.js */
const registeredCharts = new WeakSet<object>();

/** applyChartFont()が使うChart.jsの部分 */
type ChartStatic = {
  defaults: { font: { family?: string } };
  instances: Record<string, { update: (mode: "none") => void }>;
};

/**
 * Webフォントの読み込みが完了するたびに処理を実行する。
 * 描き直さない限り代替フォントのまま残る描画の更新に使う。
 * @param callback - 読み込み完了時の処理
 */
export function onFontsLoaded(callback: () => void): void {
  // テストなど、FontFaceSetがない環境では何もしない
  globalThis.document?.fonts?.addEventListener("loadingdone", callback);
}

/**
 * Chart.jsの既定フォントを指定し、フォントの読み込み後に全グラフを描き直す。
 * グラフを生成する前に呼ぶ。複数回呼んでも登録は1回だけ。
 * @param Chart - Chart.jsのコンストラクタ
 */
export function applyChartFont(Chart: ChartStatic): void {
  if (registeredCharts.has(Chart)) return;
  registeredCharts.add(Chart);
  Chart.defaults.font.family = `'${FONT_FAMILIES.body}', sans-serif`;
  onFontsLoaded(() => {
    for (const chart of Object.values(Chart.instances)) chart.update("none");
  });
}
