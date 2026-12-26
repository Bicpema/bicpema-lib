import { drawAngleArc } from "@bicpema/lib/components/angle-arc.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/角度の円弧",
  parameters: { layout: "centered" },
  argTypes: {
    degrees: { control: { type: "range", min: -180, max: 180 } },
    radius: { control: { type: "range", min: 10, max: 100 } }
  },
  args: { degrees: 40, radius: 50 }
};

/** 角度（度、反時計回りが正）と半径をコントロールで変更できる円弧。 */
export const Default = {
  render: ({ degrees, radius }) =>
    createP5Story((p) => {
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        const angle = (degrees * Math.PI) / 180;
        p.background(255);
        p.stroke(0);
        p.strokeWeight(2);
        p.line(200, 150, 350, 150);
        p.line(
          200,
          150,
          200 + 150 * Math.cos(angle),
          150 - 150 * Math.sin(angle)
        );
        drawAngleArc(p, 200, 150, angle, radius);
      };
    })
};
