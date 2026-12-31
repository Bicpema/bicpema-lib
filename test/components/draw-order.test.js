import { describe, it, expect } from "vitest";
import { drawAxes } from "../../src/components/axes.js";
import { CoordinateSystem } from "../../src/components/coordinate-system.js";
import { drawInfoPanel } from "../../src/components/info-panel.js";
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
});
