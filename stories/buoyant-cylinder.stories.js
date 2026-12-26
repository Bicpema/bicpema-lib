import {
  drawBuoyantCylinder,
  BUOYANT_CYLINDER_IMAGE_URL
} from "@bicpema/lib/components/buoyant-cylinder.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/浮力の円柱",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 150, y: 60, width: 100, height: 180 }
};

/** 位置・大きさをコントロールで変更できる浮力の円柱。 */
export const Default = {
  render: ({ x, y, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(BUOYANT_CYLINDER_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawBuoyantCylinder(p, image, x, y, width, height);
      };
    })
};
