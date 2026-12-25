import { ChartLine } from "@bicpema/lib/components/chart-line.js";

export default {
  title: "描画部品/折れ線グラフ",
  parameters: { layout: "centered" }
};

const BUTTON_CLASS =
  "cursor-pointer rounded bg-neutral-600 px-3 py-1.5 text-white hover:bg-neutral-500";

/**
 * グラフと再生操作ボタンを描画し、再生中は0.1秒分ずつデータ点を追加する。
 * @param {string} canvasId - グラフのcanvas要素のID
 * @param {Omit<import("@bicpema/lib/components/chart-line.js").ChartLineOptions, "canvasId" | "datasets">} options - グラフの設定
 * @param {{ label: string, color: string, yAxisID?: string, value: (t: number) => number }[]} series - データ系列
 * @returns {HTMLElement} ストーリーのルート要素
 */
function renderChart(canvasId, options, series) {
  const root = document.createElement("div");
  root.className = "w-[480px]";
  root.innerHTML = `
    <div class="h-[300px]"><canvas id="${canvasId}"></canvas></div>
    <div class="mt-2 flex gap-2">
      <button type="button" class="${BUTTON_CLASS}" data-action="toggle">一時停止</button>
      <button type="button" class="${BUTTON_CLASS}" data-action="reset">リセット</button>
    </div>
  `;
  const datasets = series.map(({ label, color, yAxisID }) => ({
    label,
    color,
    yAxisID,
    data: []
  }));
  const chart = new ChartLine({ ...options, canvasId, datasets });
  const toggle = root.querySelector('[data-action="toggle"]');
  let isPlaying = true;
  let frame = 0;
  toggle.addEventListener("click", () => {
    isPlaying = !isPlaying;
    toggle.textContent = isPlaying ? "一時停止" : "再開";
  });
  root.querySelector('[data-action="reset"]').addEventListener("click", () => {
    frame = 0;
    chart.reset();
  });

  let isMounted = false;
  const tick = () => {
    // storyの切り替えで要素が取り外されたら、グラフを破棄して終了する
    if (isMounted && !root.isConnected) {
      chart.dispose();
      return;
    }
    if (root.isConnected) {
      isMounted = true;
      if (isPlaying && frame < 600) {
        frame += 1;
        if (frame % 6 === 0) {
          const t = frame / 60;
          series.forEach(({ value }, i) => {
            datasets[i].data.push({ x: t, y: value(t) });
          });
        }
      }
      chart.update();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return root;
}

/** 等加速度運動のv-tグラフ。データの最大値に合わせて軸の最大値が広がる。 */
export const Default = {
  render: (args, { id }) =>
    renderChart(
      `${id}-canvas`,
      {
        title: "v-tグラフ",
        axes: [
          { id: "x", direction: "x", title: "t [s]", max: 2, maxRatio: 1 },
          { id: "y", direction: "y", title: "v [m/s]", max: 10, maxRatio: 1.2 }
        ]
      },
      [{ label: "速度", color: "#1e64dc", value: (t) => 4.9 * t }]
    )
};

/** 左右2本のY軸と凡例を表示する。 */
export const MultipleAxes = {
  render: (args, { id }) =>
    renderChart(
      `${id}-canvas`,
      {
        showLegend: true,
        axes: [
          { id: "x", direction: "x", title: "t [s]", max: 10 },
          { id: "y", direction: "y", title: "v [m/s]", max: 100 },
          {
            id: "y1",
            direction: "y",
            title: "x [m]",
            max: 500,
            position: "right",
            hideGrid: true
          }
        ]
      },
      [
        { label: "速度", color: "#1e64dc", value: (t) => 9.8 * t },
        {
          label: "位置",
          color: "#dc3232",
          yAxisID: "y1",
          value: (t) => 4.9 * t * t
        }
      ]
    )
};
