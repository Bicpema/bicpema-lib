/** p5の定数のうち、描画部品が参照するもの */
const CONSTANTS = {
  width: 400,
  height: 300,
  LEFT: "left",
  RIGHT: "right",
  CENTER: "center",
  TOP: "top",
  BOTTOM: "bottom",
  BOLD: "bold",
  CORNER: "corner",
  HALF_PI: Math.PI / 2
};

/**
 * p5のメソッド呼び出しと`drawingContext`への代入を、呼び出し順に記録するモックを作る。
 * @returns {{ p: any, calls: unknown[][] }} モックと記録
 */
export function createRecordingP() {
  /** @type {unknown[][]} */
  const calls = [];
  const drawingContext = new Proxy(
    {},
    {
      set: (_target, key, value) => {
        calls.push([`drawingContext.${String(key)}`, value]);
        return true;
      }
    }
  );
  const p = new Proxy(
    { ...CONSTANTS, drawingContext },
    {
      get: (target, key) => {
        if (key in target) return Reflect.get(target, key);
        return (/** @type {unknown[]} */ ...args) => {
          calls.push([String(key), ...args]);
          return key === "color" ? `color(${args.join(",")})` : undefined;
        };
      }
    }
  );
  return { p, calls };
}
