import { describe, it, expect } from "vitest";
import { Chart } from "../../src/utils/chart-js.js";

describe("chart-js", () => {
  it("ChartLineが使う部品を登録する", () => {
    const { registry } = Chart;
    for (const id of ["line", "scatter"]) {
      expect(() => registry.getController(id)).not.toThrow();
    }
    for (const id of ["line", "point"]) {
      expect(() => registry.getElement(id)).not.toThrow();
    }
    for (const id of ["filler", "legend", "title", "tooltip"]) {
      expect(() => registry.getPlugin(id)).not.toThrow();
    }
    expect(() => registry.getScale("linear")).not.toThrow();
  });
});
