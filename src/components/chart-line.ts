import type p5 from "p5";
import type { Chart, ChartConfiguration, ChartType, Plugin } from "chart.js";
import { createLazyImporter } from "../utils/lazy-import.js";
import { getCanvasElement } from "../utils/dom.js";
import { applyChartFont } from "../utils/font.js";
import { FONT_FAMILIES } from "../tokens/design-tokens.js";
import type { SimComponent } from "./sim-component.js";

/** `color` を省略したデータセットに順に割り当てる色（Chart.jsの標準の配色） */
const DEFAULT_COLORS = [
  "#36a2eb",
  "#ff6384",
  "#ff9f40",
  "#ffcd56",
  "#4bc0c0",
  "#9966ff",
  "#c9cbcf"
];

/** 点のラベルと点の間隔（px） */
const POINT_LABEL_OFFSET = 8;

const loadChart = createLazyImporter(() =>
  import("../utils/chart-js.js").then((module) => module.Chart)
);

/** データ点（散布図・折れ線の座標） */
export interface ChartPoint {
  x: number;
  y: number;
}

/** 軸の設定 */
export interface ChartLineAxis {
  /** 軸ID（`x` / `y` / `y1` など。`scales` のキーになる） */
  id: string;
  /** 軸の方向。`x` は点の `x`、`y` は点の `y` から最大値を求める */
  direction: "x" | "y";
  /** 軸タイトル */
  title: string;
  /** 軸タイトルの色（省略時: Chart.jsの既定） */
  color?: string;
  /** 軸の最小値（省略時: `max` を指定した軸は0、指定しない軸はChart.jsが自動で決める） */
  min?: number;
  /** 初期の最大値（省略時: Chart.jsがデータから自動で決める） */
  max?: number;
  /** 軸の位置（省略時: Chart.jsの既定） */
  position?: "left" | "right" | "top" | "bottom";
  /**
   * 実データの最大値に掛ける倍率。指定すると `update()` のたびに
   * 軸の最大値を「実データの最大値 × 倍率」へ更新する（省略時: 自動調整しない）
   */
  maxRatio?: number;
  /** 自動調整する最大値の下限（省略時: 初期の最大値） */
  minMax?: number;
  /** 軸タイトルのフォントサイズ（省略時: Chart.jsの既定） */
  titleFontSize?: number;
  /** 目盛りのフォントサイズ（省略時: Chart.jsの既定） */
  tickFontSize?: number;
  /** 目盛りの間隔（省略時: Chart.jsが自動で決める） */
  tickStep?: number;
  /** 目盛りを置く値（等間隔でない目盛り向け。配列を書き換えると次の `update()` で反映される） */
  tickValues?: number[];
  /** 目盛りの値を文字列にする関数（省略時: Chart.jsの既定） */
  tickFormat?: (value: number) => string;
  /** trueのとき、目盛りの値を表示しない（数値を示さない模式的なグラフ向け。省略時: false） */
  hideTicks?: boolean;
  /** trueのとき、この軸のグリッド線をプロット領域へ描画しない（右側の第2軸向け。省略時: false） */
  hideGrid?: boolean;
}

/** データセットの設定 */
export interface ChartLineDataset {
  /** 凡例などに使うラベル */
  label: string;
  /** 線・点の色（省略時: Chart.jsの標準の配色を順に使う） */
  color?: string;
  /** データ配列。参照を保持し、`update()` のたびにChart.jsへ再設定する */
  data: ChartPoint[];
  /** 対応するY軸のID（省略時: `y`） */
  yAxisID?: string;
  /** 点の半径（省略時: 2） */
  pointRadius?: number;
  /** 線の破線パターン（省略時: 実線） */
  borderDash?: number[];
  /** 線の下を塗りつぶす色（指定すると塗りつぶす。省略時: 塗りつぶさない） */
  fillColor?: string;
  /** 線の曲がり具合（省略時: Chart.jsの既定） */
  tension?: number;
  /** 線の太さ（省略時: Chart.jsの既定） */
  borderWidth?: number;
  /** falseのとき、点を線で結ばない（省略時: true） */
  showLine?: boolean;
  /** trueのとき、凡例に表示しない（現在点などの補助的なデータ向け。省略時: false） */
  hideInLegend?: boolean;
  /** 点の横に表示する文字列を返す関数（省略時: 表示しない） */
  pointLabel?: (point: ChartPoint) => string;
}

/** ChartLineの設定 */
export interface ChartLineOptions {
  /** canvas要素のID */
  canvasId: string;
  /** グラフの種類（省略時: `scatter`） */
  type?: Extract<ChartType, "scatter" | "line">;
  /** グラフのタイトル（省略時: 表示しない） */
  title?: string;
  /** 軸の設定（複数軸可。IDが `x` の軸を含める。カテゴリ軸は登録していない） */
  axes: ChartLineAxis[];
  /** データセットの設定 */
  datasets: ChartLineDataset[];
  /** 凡例を表示するか（省略時: false） */
  showLegend?: boolean;
  /** グラフタイトルのフォントサイズ（省略時: Chart.jsの既定） */
  titleFontSize?: number;
  /** 凡例のフォントサイズ（省略時: Chart.jsの既定） */
  legendFontSize?: number;
  /** 文字の色（暗い背景向け。省略時: Chart.jsの既定） */
  textColor?: string;
  /** グリッド線の色（暗い背景向け。省略時: Chart.jsの既定） */
  gridColor?: string;
}

/**
 * 指定がある項目だけを持つ `font` / `color` の設定を生成する。
 * @param fontSize - フォントサイズ
 * @param color - 文字の色
 * @returns Chart.jsの文字の設定
 */
function textStyle(fontSize?: number, color?: string): object {
  return {
    ...(fontSize === undefined ? {} : { font: { size: fontSize } }),
    ...(color ? { color } : {})
  };
}

/**
 * 軸1本分のChart.jsの設定を生成する。
 * @param axis - 軸設定
 * @param options - ChartLineの設定
 * @returns `scales` の1要素
 */
function buildScale(
  axis: ChartLineAxis,
  { textColor, gridColor }: ChartLineOptions
): object {
  const min = axis.min ?? (axis.max === undefined ? undefined : 0);
  const grid = {
    ...(axis.hideGrid ? { drawOnChartArea: false } : {}),
    ...(gridColor ? { color: gridColor } : {})
  };
  const { tickFormat, tickValues } = axis;
  return {
    type: "linear",
    ...(min === undefined ? {} : { min }),
    ...(axis.max === undefined ? {} : { max: axis.max }),
    ...(axis.position ? { position: axis.position } : {}),
    title: {
      display: true,
      text: axis.title,
      ...textStyle(axis.titleFontSize, axis.color ?? textColor)
    },
    ticks: {
      ...textStyle(axis.tickFontSize, textColor),
      ...(axis.tickStep === undefined ? {} : { stepSize: axis.tickStep }),
      ...(tickFormat
        ? {
            /** 目盛りの値を `tickFormat` で文字列にする */
            callback: (value: number | string) => tickFormat(Number(value))
          }
        : {}),
      ...(axis.hideTicks ? { display: false } : {})
    },
    ...(Object.keys(grid).length > 0 ? { grid } : {}),
    ...(tickValues
      ? {
          /**
           * 目盛りを `tickValues` の値に置き換える
           * @param scale - Chart.jsの軸
           */
          afterBuildTicks: (scale: { ticks: { value: number }[] }) => {
            scale.ticks = tickValues.map((value) => ({ value }));
          }
        }
      : {})
  };
}

/**
 * データセット1件分のChart.jsの設定を生成する。
 * @param d - データセット設定
 * @param index - データセットの番号（配色の割り当てに使う）
 * @returns `data.datasets` の1要素
 */
function buildDataset(d: ChartLineDataset, index: number): object {
  const color = d.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length];
  return {
    label: d.label,
    data: d.data,
    showLine: d.showLine ?? true,
    pointRadius: d.pointRadius ?? 2,
    pointBackgroundColor: color,
    borderColor: color,
    fill: d.fillColor !== undefined,
    ...(d.borderWidth === undefined ? {} : { borderWidth: d.borderWidth }),
    ...(d.fillColor !== undefined ? { backgroundColor: d.fillColor } : {}),
    ...(d.borderDash ? { borderDash: d.borderDash } : {}),
    ...(d.tension !== undefined ? { tension: d.tension } : {}),
    ...(d.yAxisID ? { yAxisID: d.yAxisID } : {})
  };
}

/**
 * タイトルと凡例のプラグイン設定を生成する。
 * @param options - ChartLineの設定
 * @returns `options.plugins`
 */
function buildPlugins({
  title,
  titleFontSize,
  showLegend,
  legendFontSize,
  textColor,
  datasets
}: ChartLineOptions): object {
  const labels = {
    ...textStyle(legendFontSize, textColor),
    ...(datasets.some((d) => d.hideInLegend)
      ? {
          /**
           * `hideInLegend` のデータセットを凡例から除く
           * @param item - 凡例の項目
           * @returns 表示するならtrue
           */
          filter: (item: { datasetIndex?: number }) =>
            !datasets[item.datasetIndex ?? 0]?.hideInLegend
        }
      : {})
  };
  return {
    title: {
      display: !!title,
      text: title ?? "",
      ...textStyle(titleFontSize, textColor)
    },
    legend: {
      display: !!showLegend,
      ...(Object.keys(labels).length > 0 ? { labels } : {})
    }
  };
}

/**
 * `pointLabel` を持つデータセットの点の横へ文字列を描くChart.jsプラグインを生成する。
 * 右端・上端からはみ出す場合は、点の左側・下側へ置く。
 * @param datasets - データセット設定
 * @returns Chart.jsのプラグイン
 */
function buildPointLabelPlugin(datasets: ChartLineDataset[]): Plugin {
  return {
    id: "bicpemaPointLabel",
    /** データセットの描画後に点のラベルを描く */
    afterDatasetsDraw(chart) {
      const { ctx, chartArea } = chart;
      datasets.forEach((d, i) => {
        if (!d.pointLabel) return;
        const elements = chart.getDatasetMeta(i).data;
        ctx.save();
        ctx.font = `12px '${FONT_FAMILIES.body}', sans-serif`;
        ctx.fillStyle = d.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length];
        d.data.forEach((point, j) => {
          const element = elements[j];
          if (!element) return;
          const text = d.pointLabel!(point);
          const { width } = ctx.measureText(text);
          const fitsRight =
            element.x + POINT_LABEL_OFFSET + width <= chartArea.right;
          const fitsAbove = element.y - POINT_LABEL_OFFSET * 2 >= chartArea.top;
          ctx.textAlign = fitsRight ? "left" : "right";
          ctx.textBaseline = fitsAbove ? "bottom" : "top";
          ctx.fillText(
            text,
            element.x + (fitsRight ? 1 : -1) * POINT_LABEL_OFFSET,
            element.y + (fitsAbove ? -1 : 1) * POINT_LABEL_OFFSET
          );
        });
        ctx.restore();
      });
    }
  };
}

/**
 * Chart.jsの折れ線・散布図を扱う部品。
 * `update()` は `destroy()` せず、データセット・タイトル・`scales.*.max` のみ更新して `chart.update("none")` を呼ぶ。
 * データセット設定の `label` / `color` などは、書き換えると次の `update()` で反映される。
 * Chart.jsは番号の小さいデータセットを手前に描くため、現在点などは先頭に置く。
 * Chart.jsは遅延読み込みし、読み込み完了までの `update()` は読み込み待ちになる。
 * Chart.js自身が描画するため `draw(p)` は何もしない。
 */
export class ChartLine implements SimComponent {
  private chart: Chart | null = null;
  private loading = false;
  // 読み込み失敗後に毎フレーム再試行してネットワークに負荷をかけないよう、一度失敗したら諦める。
  private loadFailed = false;
  private disposed = false;

  /**
   * @param options - 設定。`canvasId` / `type` / `title` / `axes` / `datasets` / `showLegend`
   */
  constructor(private readonly options: ChartLineOptions) {}

  /** データと軸の最大値をChart.jsへ反映して再描画する（初回はChart.jsを読み込んでから生成する） */
  update(): void {
    if (this.disposed) return;
    if (!this.chart) {
      this.loadAndCreate();
      return;
    }
    this.applyToChart(this.chart, (axis) =>
      axis.maxRatio === undefined ? undefined : this.computeMax(axis)
    );
  }

  /**
   * 軸の最大値を明示的に設定する（次の `update()` で反映される）。
   * `maxRatio` による自動調整より優先したいときは、自動調整を指定せずこちらを使う。
   * @param axisId - 軸ID
   * @param max - 最大値
   */
  setAxisMax(axisId: string, max: number): void {
    const scale = this.chart?.options.scales?.[axisId];
    if (scale) scale.max = max;
  }

  /**
   * グラフのタイトルを変更する（次の `update()` で反映される）。
   * @param title - タイトル
   */
  setTitle(title: string): void {
    this.options.title = title;
    const plugin = this.chart?.options.plugins?.title;
    if (plugin) {
      plugin.text = title;
      plugin.display = !!title;
    }
  }

  /** `draw(p)` は何もしない（Chart.js自身が描画するため） */
  // oxlint-disable-next-line class-methods-use-this -- SimComponentの実装として必要
  draw(_p: p5): void {}

  /** データ配列を空にし、軸の最大値を初期値へ戻して再描画する */
  reset(): void {
    for (const d of this.options.datasets) d.data.length = 0;
    if (!this.chart) return;
    this.applyToChart(this.chart, (axis) => axis.max);
  }

  /** Chart.jsのインスタンスを破棄する。呼んだ後は再利用しない */
  dispose(): void {
    this.disposed = true;
    this.chart?.destroy();
    this.chart = null;
  }

  /** Chart.jsを読み込み、完了後にチャートを生成して初回の更新を行う */
  private loadAndCreate(): void {
    if (this.loading || this.loadFailed) return;
    this.loading = true;
    loadChart()
      .then((ChartCtor) => {
        this.loading = false;
        if (this.disposed || this.chart) return;
        const canvas = getCanvasElement(this.options.canvasId);
        if (!canvas) return;
        applyChartFont(ChartCtor);
        this.chart = new ChartCtor(canvas, this.buildConfig());
        this.update();
      })
      .catch((error) => {
        this.loading = false;
        this.loadFailed = true;
        // 失敗をユーザーへ通知するUIがないため、原因調査用にログのみ出力する。
        // oxlint-disable-next-line no-console -- 上記コメントの理由により意図的な出力
        console.error("Chart.jsの読み込みに失敗しました。", error);
      });
  }

  /**
   * データと軸の最大値をChart.jsへ再設定して再描画する。
   * @param chart - 反映先のChart.jsインスタンス
   * @param getMax - 軸の新しい最大値を返す関数（`undefined`なら変更しない）
   */
  private applyToChart(
    chart: Chart,
    getMax: (axis: ChartLineAxis) => number | undefined
  ): void {
    this.options.datasets.forEach((d, i) => {
      Object.assign(chart.data.datasets[i], buildDataset(d, i));
    });
    for (const axis of this.options.axes) {
      const scale = chart.options.scales?.[axis.id];
      const max = getMax(axis);
      if (scale && max !== undefined) scale.max = max;
      const { title } = (scale ?? {}) as { title?: { text?: string } };
      if (title) title.text = axis.title;
    }
    chart.update("none");
  }

  /**
   * 実データの最大値から軸の最大値を求める。
   * @param axis - 軸設定
   * @returns 実データの最大値 × 倍率（下限は `minMax`、小数1桁に丸める）
   */
  private computeMax(axis: ChartLineAxis): number {
    let max = -Infinity;
    for (const d of this.options.datasets) {
      const onAxis = axis.direction === "x" || (d.yAxisID ?? "y") === axis.id;
      if (onAxis) {
        for (const point of d.data) max = Math.max(max, point[axis.direction]);
      }
    }
    const floor = axis.minMax ?? axis.max ?? -Infinity;
    return parseFloat((Math.max(max, floor) * (axis.maxRatio ?? 1)).toFixed(1));
  }

  /** @returns Chart.jsの生成時に渡す設定 */
  private buildConfig(): ChartConfiguration {
    const { axes, datasets, type } = this.options;
    return {
      type: type ?? "scatter",
      data: { datasets: datasets.map(buildDataset) },
      plugins: [buildPointLabelPlugin(datasets)],
      options: {
        plugins: buildPlugins(this.options),
        scales: Object.fromEntries(
          axes.map((axis) => [axis.id, buildScale(axis, this.options)])
        ),
        animation: false,
        maintainAspectRatio: false
      }
    } as unknown as ChartConfiguration;
  }
}
