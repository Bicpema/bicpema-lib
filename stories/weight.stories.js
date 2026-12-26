import {
  drawWeight,
  WEIGHT_IMAGE_URL
} from "@bicpema/lib/components/weight.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/おもり",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 10, max: 400 } },
    height: { control: { type: "range", min: 10, max: 300 } }
  },
  args: { x: 150, y: 100, width: 100, height: 100 }
};

/** 左上の位置・幅・高さをコントロールで変更できるおもり。 */
export const Default = {
  render: ({ x, y, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(WEIGHT_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawWeight(p, image, x, y, width, height);
      };
    })
};
