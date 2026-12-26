import {
  drawCalorimeter,
  CALORIMETER_IMAGE_URL
} from "@bicpema/lib/components/calorimeter.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/熱量計",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 108, width: 184, height: 270 }
};

/** 左端の位置・幅・高さをコントロールで変更できる熱量計。 */
export const Default = {
  render: ({ x, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(CALORIMETER_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawCalorimeter(p, image, x, 15, width, height);
      };
    })
};
