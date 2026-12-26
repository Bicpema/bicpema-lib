import {
  drawGround,
  GROUND_IMAGE_URL
} from "@bicpema/lib/components/ground.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/地面",
  parameters: { layout: "centered" },
  argTypes: {
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 150 } }
  },
  args: { y: 240, width: 400, height: 50 }
};

/** 上端の位置・幅・高さをコントロールで変更できる地面。 */
export const Default = {
  render: ({ y, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(GROUND_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawGround(p, image, 0, y, width, height);
      };
    })
};
