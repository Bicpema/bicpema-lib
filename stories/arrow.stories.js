import {
  Arrow,
  drawArrow,
  drawArrowWithLabel
} from "@bicpema/lib/components/arrow.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/矢印",
  parameters: { layout: "centered" },
  argTypes: {
    length: { control: { type: "range", min: 0, max: 300 } },
    angle: { control: { type: "range", min: 0, max: 360 } },
    weight: { control: { type: "range", min: 1, max: 10 } },
    headSize: { control: { type: "range", min: 4, max: 30 } }
  },
  args: { length: 150, angle: 30, weight: 3, headSize: 12 }
};

/** 長さ・角度・太さ・頭の大きさをコントロールで変更できる矢印。 */
export const Default = {
  parameters: {
    controls: { include: ["length", "angle", "weight", "headSize"] }
  },
  render: ({ length, angle, weight, headSize }) =>
    createP5Story((p) => {
      const arrow = new Arrow(0, 0, 0, 0, null, {});
      p.setup = () => {
        p.createCanvas(400, 300);
        arrow.color = p.color(220, 50, 50);
      };
      p.draw = () => {
        p.background(255);
        const rad = p.radians(angle);
        const cx = p.width / 2 - (length * Math.cos(rad)) / 2;
        const cy = p.height / 2 + (length * Math.sin(rad)) / 2;
        arrow.set(
          cx,
          cy,
          cx + length * Math.cos(rad),
          cy - length * Math.sin(rad)
        );
        arrow.style = { weight, headSize };
        arrow.update();
        arrow.draw(p);
      };
    })
};

/**
 * キャンバス中央に置く矢印の始点と終点を求める。
 * @param {import("p5")} p - p5インスタンス
 * @param {number} length - 長さ（px）
 * @param {number} angle - 角度（度、反時計回り）
 * @returns {[number, number, number, number]} 始点X・Y、終点X・Y
 */
function centeredEndpoints(p, length, angle) {
  const rad = p.radians(angle);
  const dx = length * Math.cos(rad);
  const dy = -length * Math.sin(rad);
  const fromX = (p.width - dx) / 2;
  const fromY = (p.height - dy) / 2;
  return [fromX, fromY, fromX + dx, fromY + dy];
}

/** `drawArrow()`関数。状態を持たずに矢印を1本描画する。 */
export const DrawArrow = {
  parameters: {
    controls: { include: ["length", "angle", "weight", "headSize"] }
  },
  render: ({ length, angle, weight, headSize }) =>
    createP5Story((p) => {
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawArrow(
          p,
          ...centeredEndpoints(p, length, angle),
          p.color(220, 50, 50),
          { weight, headSize }
        );
      };
    })
};

/** `drawArrowWithLabel()`関数。矢印の中点から法線方向にずらした位置にラベルを描画する。 */
export const DrawArrowWithLabel = {
  argTypes: {
    label: { control: "text" },
    labelFontSize: { control: { type: "range", min: 8, max: 40 } },
    labelOffset: { control: { type: "range", min: -50, max: 50 } }
  },
  args: { label: "重力", labelFontSize: 16, labelOffset: 18 },
  render: ({
    length,
    angle,
    weight,
    headSize,
    label,
    labelFontSize,
    labelOffset
  }) =>
    createP5Story((p) => {
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawArrowWithLabel(
          p,
          ...centeredEndpoints(p, length, angle),
          p.color(30, 100, 220),
          label,
          { weight, headSize, labelFontSize, labelOffset }
        );
      };
    })
};
