import {
  drawLensObject,
  CANDLE_IMAGE_URL,
  LETTER_F_IMAGE_URL,
  LED_IMAGE_URL
} from "@bicpema/lib/components/lens-object.js";
import { createP5Story } from "./p5-decorator.js";

const IMAGE_URLS = {
  ろうそく: CANDLE_IMAGE_URL,
  文字F: LETTER_F_IMAGE_URL,
  LED: LED_IMAGE_URL
};

export default {
  title: "描画部品/レンズの物体",
  parameters: { layout: "centered" },
  argTypes: {
    type: { control: { type: "select" }, options: Object.keys(IMAGE_URLS) },
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { type: "ろうそく", x: 150, y: 50, width: 100, height: 200 }
};

/** 画像の種類・位置・大きさをコントロールで変更できるレンズの物体。 */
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
        drawLensObject(p, image, x, y, width, height);
      };
    })
};
