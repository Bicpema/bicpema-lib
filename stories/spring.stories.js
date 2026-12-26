import {
  drawSpring,
  SPRING_IMAGE_URL
} from "@bicpema/lib/components/spring.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/ばね",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 150 } },
    width: { control: { type: "range", min: 0, max: 150 } },
    length: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 200, y: 20, width: 60, length: 180 }
};

/** 上端の中央の位置・幅・長さをコントロールで変更できるばね。 */
export const Default = {
  render: ({ x, y, width, length }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(SPRING_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        p.line(x - 50, y, x + 50, y);
        drawSpring(p, image, x, y, width, length);
      };
    })
};
