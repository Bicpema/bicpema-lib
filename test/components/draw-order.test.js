import { describe, it, expect } from "vitest";
import { drawAxes } from "../../src/components/axes.js";
import { CoordinateSystem } from "../../src/components/coordinate-system.js";
import { drawInfoPanel } from "../../src/components/info-panel.js";
import { drawPlotArea } from "../../src/components/plot-area.js";
import { createRecordingP } from "../helpers/recordingP.js";

const cs = new CoordinateSystem({ originX: 200, originY: 150, scaleX: 1 });

describe("p5の呼び出し順", () => {
  it("drawInfoPanel", () => {
    const { p, calls } = createRecordingP();
    drawInfoPanel(
      p,
      [
        { label: "a", value: "1", unit: "m", dividerAbove: true },
        {
          label: "b",
          value: "2",
          secondValue: "30",
          secondUnit: "°",
          color: "red",
          dividerAbove: true
        }
      ],
      { font: "serif" }
    );
    expect(calls).toMatchSnapshot();
  });

  it("drawAxes", () => {
    const { p, calls } = createRecordingP();
    drawAxes(p, cs, {
      xLabel: "x",
      yLabel: "速度",
      originLabel: "O",
      bothDirections: true,
      yLabelVertical: true
    });
    expect(calls).toMatchSnapshot();
  });

  it("drawPlotArea", () => {
    const { p, calls } = createRecordingP();
    drawPlotArea(p, cs, {
      bounds: { left: 100, top: 50, right: 300, bottom: 250 },
      gridStepX: 50,
      series: [
        {
          points: [
            { x: 0, y: 0 },
            { x: 10, y: 10 }
          ],
          color: /** @type {any} */ ("red"),
          label: "s"
        }
      ],
      axisLine: {},
      ticks: { stepX: 50, stepY: 50 },
      labels: { xTitle: "x", yTitle: "y", title: "t" },
      legend: {}
    });
    expect(calls).toMatchSnapshot();
  });
});
