/**
 * chart-js
 *
 * `ChartLine` が使うChart.jsの部品だけを登録して公開する。`chart.js/auto` は
 * すべての部品をバンドルするため使わない。バンドルから未使用の部品を除けるように、
 * このモジュールで静的に名前を指定してimportし、このモジュールを遅延読み込みする。
 */
import {
  Chart,
  Filler,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  ScatterController,
  Title,
  Tooltip
} from "chart.js";

Chart.register(
  LineController,
  ScatterController,
  LineElement,
  PointElement,
  LinearScale,
  Filler,
  Legend,
  Title,
  Tooltip
);

export { Chart };
