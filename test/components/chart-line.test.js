import { describe, it, expect, vi, beforeEach } from "vitest";

/** @type {any[]} */
const chartInstances = [];
class FakeChart {
  static defaults = { font: {} };
  static instances = {};

  /**
   * @param {any} canvas - canvas
   * @param {any} config - 設定
   */
  constructor(canvas, config) {
    this.canvas = canvas;
    this.config = config;
    this.data = config.data;
    this.options = config.options;
    this.update = vi.fn();
    this.destroy = vi.fn();
    chartInstances.push(this);
  }
}
vi.mock("../../src/utils/chart-js.js", () => ({ Chart: FakeChart }));
vi.mock("../../src/utils/dom.js", () => ({
  getCanvasElement: vi.fn((id) => (id === "missing" ? null : { id }))
}));

const { ChartLine } = await import("../../src/components/chart-line.js");

/**
 * @param {Partial<any>} [overrides] - 上書きする設定
 * @returns {any} ChartLineの設定
 */
function createOptions(overrides = {}) {
  return {
    canvasId: "c",
    title: "t",
    axes: [
      { id: "x", direction: "x", title: "時間", max: 5 },
      {
        id: "y",
        direction: "y",
        title: "速度",
        color: "red",
        max: 10,
        maxRatio: 1.2
      }
    ],
    datasets: [{ label: "v", color: "red", data: [] }],
    ...overrides
  };
}

/** 非同期の読み込み完了を待つ */
const flush = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 0);
  });

describe("ChartLine", () => {
  beforeEach(() => {
    chartInstances.length = 0;
  });

  it("初回のupdateでChart.jsを読み込み、チャートを1回だけ生成する", async () => {
    const line = new ChartLine(createOptions());
    line.update();
    line.update();
    await flush();
    expect(chartInstances).toHaveLength(1);
    const { config } = chartInstances[0];
    expect(config.type).toBe("scatter");
    expect(config.options.scales.y.max).toBe(12);
    expect(config.options.scales.y.title.color).toBe("red");
  });

  it("2回目以降のupdateはdestroyせずdataとmaxだけ更新する", async () => {
    const opts = createOptions();
    const line = new ChartLine(opts);
    line.update();
    await flush();
    const chart = chartInstances[0];
    opts.datasets[0].data.push({ x: 1, y: 20 });
    line.update();
    expect(chart.destroy).not.toHaveBeenCalled();
    expect(chart.data.datasets[0].data).toBe(opts.datasets[0].data);
    expect(chart.options.scales.y.max).toBe(24);
    expect(chart.options.scales.x.max).toBe(5);
    expect(chart.update).toHaveBeenLastCalledWith("none");
    expect(chartInstances).toHaveLength(1);
  });

  it("複数軸では、yAxisIDが一致するデータセットだけで最大値を求める", async () => {
    const opts = createOptions({
      axes: [
        { id: "x", direction: "x", title: "t", max: 5 },
        { id: "y", direction: "y", title: "a", max: 1, maxRatio: 1 },
        {
          id: "y1",
          direction: "y",
          title: "b",
          max: 1,
          maxRatio: 1,
          position: "right"
        }
      ],
      datasets: [
        { label: "a", color: "red", data: [{ x: 0, y: 3 }] },
        { label: "b", color: "blue", data: [{ x: 0, y: 8 }], yAxisID: "y1" }
      ]
    });
    const line = new ChartLine(opts);
    line.update();
    await flush();
    line.update();
    const { scales } = chartInstances[0].options;
    expect(scales.y.max).toBe(3);
    expect(scales.y1.max).toBe(8);
    expect(scales.y1.position).toBe("right");
  });

  it("resetはデータを空にして軸の最大値を初期値へ戻す", async () => {
    const opts = createOptions();
    const line = new ChartLine(opts);
    line.update();
    await flush();
    opts.datasets[0].data.push({ x: 1, y: 20 });
    line.update();
    line.reset();
    expect(opts.datasets[0].data).toHaveLength(0);
    expect(chartInstances[0].options.scales.y.max).toBe(10);
    expect(chartInstances[0].destroy).not.toHaveBeenCalled();
  });

  it("disposeでdestroyし、以降のupdateでは再生成しない", async () => {
    const line = new ChartLine(createOptions());
    line.update();
    await flush();
    line.dispose();
    expect(chartInstances[0].destroy).toHaveBeenCalledTimes(1);
    line.update();
    await flush();
    expect(chartInstances).toHaveLength(1);
  });

  it("canvasが無い場合は生成しない", async () => {
    const line = new ChartLine(createOptions({ canvasId: "missing" }));
    line.update();
    await flush();
    expect(chartInstances).toHaveLength(0);
  });

  it("見た目の任意設定（点の半径・破線・塗りつぶし・フォント・グリッド）をChart.jsへ渡す", async () => {
    const line = new ChartLine(
      createOptions({
        showLegend: true,
        titleFontSize: 18,
        legendFontSize: 13,
        axes: [
          { id: "x", direction: "x", title: "t", max: 5 },
          {
            id: "y1",
            direction: "y",
            title: "v",
            max: 5,
            titleFontSize: 14,
            tickFontSize: 12,
            hideGrid: true
          }
        ],
        datasets: [
          {
            label: "v",
            color: "red",
            data: [],
            yAxisID: "y1",
            pointRadius: 0,
            borderDash: [6, 4],
            fillColor: "rgba(255,0,0,0.1)",
            tension: 0.2
          }
        ]
      })
    );
    line.update();
    await flush();
    const { options, data } = chartInstances[0].config;
    expect(options.plugins.title.font.size).toBe(18);
    expect(options.plugins.legend.labels.font.size).toBe(13);
    expect(options.scales.y1.title.font.size).toBe(14);
    expect(options.scales.y1.ticks.font.size).toBe(12);
    expect(options.scales.y1.grid.drawOnChartArea).toBe(false);
    expect(data.datasets[0]).toMatchObject({
      pointRadius: 0,
      borderDash: [6, 4],
      fill: true,
      backgroundColor: "rgba(255,0,0,0.1)",
      tension: 0.2
    });
  });

  it("drawは何も描画しない", () => {
    const line = new ChartLine(createOptions());
    const p = {};
    expect(() => line.draw(/** @type {any} */ (p))).not.toThrow();
  });
});

describe("ChartLineの生成設定", () => {
  it("省略可能な項目をすべて指定した設定", async () => {
    chartInstances.length = 0;
    const line = new ChartLine(
      createOptions({
        type: "line",
        showLegend: true,
        titleFontSize: 20,
        legendFontSize: 9,
        axes: [
          {
            id: "y1",
            direction: "y",
            title: "a",
            color: "blue",
            min: -1,
            max: 2,
            position: "right",
            titleFontSize: 8,
            tickFontSize: 7,
            hideGrid: true
          },
          { id: "x", direction: "x", title: "b", max: 3 }
        ],
        datasets: [
          {
            label: "v",
            color: "red",
            data: [],
            yAxisID: "y1",
            pointRadius: 0,
            borderDash: [4, 2],
            fillColor: "pink",
            tension: 0
          },
          { label: "w", color: "green", data: [] }
        ]
      })
    );
    line.update();
    await flush();
    expect(chartInstances[0].config).toMatchSnapshot();
  });
});

describe("ChartLineの追加設定", () => {
  beforeEach(() => {
    chartInstances.length = 0;
  });

  /**
   * @param {any} options - ChartLineの設定
   * @returns {Promise<{ line: any, chart: any }>} 生成した部品とチャート
   */
  async function create(options) {
    const line = new ChartLine(options);
    line.update();
    await flush();
    return { line, chart: chartInstances[0] };
  }

  it("maxを省略した軸はmin・maxを指定せず、Chart.jsの自動調整に任せる", async () => {
    const { chart } = await create(
      createOptions({ axes: [{ id: "x", direction: "x", title: "t" }] })
    );
    expect(chart.options.scales.x).not.toHaveProperty("min");
    expect(chart.options.scales.x).not.toHaveProperty("max");
  });

  it("目盛りの間隔・表記・非表示と、文字・グリッドの色を渡す", async () => {
    const { chart } = await create(
      createOptions({
        textColor: "white",
        gridColor: "gray",
        axes: [
          {
            id: "y",
            direction: "y",
            title: "N",
            max: 1,
            tickStep: 0.5,
            tickFormat: (/** @type {number} */ value) => `${value}個`,
            hideTicks: true
          }
        ]
      })
    );
    const { ticks, title, grid } = chart.options.scales.y;
    expect(ticks.stepSize).toBe(0.5);
    expect(ticks.callback("1")).toBe("1個");
    expect(ticks.display).toBe(false);
    expect(ticks.color).toBe("white");
    expect(title.color).toBe("white");
    expect(grid.color).toBe("gray");
    expect(chart.options.plugins.title.color).toBe("white");
    expect(chart.options.plugins.legend.labels.color).toBe("white");
  });

  it("colorを省略すると配色を順に割り当てる", async () => {
    const { chart } = await create(
      createOptions({
        datasets: [
          { label: "a", data: [] },
          { label: "b", data: [] }
        ]
      })
    );
    const colors = chart.data.datasets.map(
      (/** @type {any} */ d) => d.borderColor
    );
    expect(colors).toEqual(["#36a2eb", "#ff6384"]);
  });

  it("labelとcolorの書き換え、setTitleをupdateで反映する", async () => {
    const opts = createOptions();
    const { line, chart } = await create(opts);
    chart.options.plugins = { title: { text: "t", display: true } };
    opts.datasets[0].label = "w";
    opts.datasets[0].color = "blue";
    line.setTitle("new");
    line.update();
    expect(chart.data.datasets[0]).toMatchObject({
      label: "w",
      borderColor: "blue"
    });
    expect(chart.options.plugins.title.text).toBe("new");
  });

  it("pointLabelの文字列を点の横に描き、端では内側へ寄せる", async () => {
    const { chart } = await create(
      createOptions({
        datasets: [
          {
            label: "p",
            color: "red",
            data: [
              { x: 1, y: 2 },
              { x: 9, y: 9 }
            ],
            pointLabel: (/** @type {any} */ point) => `(${point.x}, ${point.y})`
          }
        ]
      })
    );
    /** @type {any[]} */
    const calls = [];
    /** @type {any} */
    const ctx = {
      save: vi.fn(),
      restore: vi.fn(),
      measureText: () => ({ width: 30 }),
      /**
       * @param {string} text - 文字列
       * @param {number} x - x座標
       * @param {number} y - y座標
       */
      fillText(text, x, y) {
        calls.push([text, x, y, this.textAlign, this.textBaseline]);
      }
    };
    chart.config.plugins[0].afterDatasetsDraw({
      ctx,
      chartArea: { right: 100, top: 0 },
      getDatasetMeta: () => ({
        data: [
          { x: 10, y: 50 },
          { x: 90, y: 5 }
        ]
      })
    });
    expect(calls).toEqual([
      ["(1, 2)", 18, 42, "left", "bottom"],
      ["(9, 9)", 82, 13, "right", "top"]
    ]);
  });
});

describe("ChartLineの目盛り・凡例・軸タイトル", () => {
  beforeEach(() => {
    chartInstances.length = 0;
  });

  it("tickValuesの目盛り、凡例の除外、線なし、軸タイトルの更新を反映する", async () => {
    const opts = createOptions({
      axes: [{ id: "x", direction: "x", title: "a", tickValues: [1, 4] }],
      datasets: [
        { label: "p", data: [], showLine: false, hideInLegend: true },
        { label: "q", data: [] }
      ]
    });
    const line = new ChartLine(opts);
    line.update();
    await flush();
    const chart = chartInstances[0];
    const scale = { ticks: [] };
    chart.options.scales.x.afterBuildTicks(scale);
    expect(scale.ticks).toEqual([{ value: 1 }, { value: 4 }]);
    const { filter } = chart.options.plugins.legend.labels;
    expect(filter({ datasetIndex: 0 })).toBe(false);
    expect(filter({ datasetIndex: 1 })).toBe(true);
    expect(chart.data.datasets[0].showLine).toBe(false);
    opts.axes[0].title = "b";
    line.update();
    expect(chart.options.scales.x.title.text).toBe("b");
  });
});
