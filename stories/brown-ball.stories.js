import {
  drawBrownBall,
  BROWN_BALL_IMAGE_URL
} from "@bicpema/lib/components/brown-ball.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/茶色の球",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    diameter: { control: { type: "range", min: 10, max: 200 } }
  },
  args: { x: 200, y: 150, diameter: 60 }
};

/** 中心の位置と直径をコントロールで変更できる茶色の球。 */
export const Default = {
  render: ({ x, y, diameter }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(BROWN_BALL_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawBrownBall(p, image, x, y, diameter);
      };
    })
};
