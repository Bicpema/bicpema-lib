import {
  drawObserverHead,
  OBSERVER_HEAD_IMAGE_URL
} from "@bicpema/lib/components/observer-head.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/観察者の横顔",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 120, width: 160, height: 160 }
};

/** 左端の位置・幅・高さをコントロールで変更できる観察者の横顔。 */
export const Default = {
  render: ({ x, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(OBSERVER_HEAD_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        // 線が薄い画像のため、背景を暗くして表示する
        p.background(80);
        drawObserverHead(p, image, x, 70, width, height);
      };
    })
};
