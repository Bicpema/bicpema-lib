import {
  drawLens,
  CONVEX_LENS_IMAGE_URL,
  CONCAVE_LENS_IMAGE_URL
} from "@bicpema/lib/components/lens.js";
import { createP5Story } from "./p5-decorator.js";

const IMAGE_URLS = {
  凸レンズ: CONVEX_LENS_IMAGE_URL,
  凹レンズ: CONCAVE_LENS_IMAGE_URL
};

export default {
  title: "描画部品/レンズ",
  parameters: { layout: "centered" },
  argTypes: {
    type: { control: { type: "select" }, options: Object.keys(IMAGE_URLS) },
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { type: "凸レンズ", x: 175, y: 50, width: 50, height: 200 }
};

/** 画像の種類・位置・大きさをコントロールで変更できるレンズ。 */
export const Default = {
  render: ({ type, x, y, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(IMAGE_URLS[type]);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawLens(p, image, x, y, width, height);
      };
    })
};
