import {
  drawCart,
  SIMPLE_TROLLEY_IMAGE_URL,
  REAL_TROLLEY_IMAGE_URL
} from "@bicpema/lib/components/cart.js";
import { createP5Story } from "./p5-decorator.js";

const URLS = {
  simpleTrolley: SIMPLE_TROLLEY_IMAGE_URL,
  realTrolley: REAL_TROLLEY_IMAGE_URL
};

export default {
  title: "描画部品/台車",
  parameters: { layout: "centered" },
  argTypes: {
    image: {
      control: { type: "select" },
      options: ["simpleTrolley", "realTrolley"]
    },
    x: { control: { type: "range", min: 0, max: 300 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { image: "simpleTrolley", x: 80, y: 90, width: 240, height: 120 }
};

/** 画像の種類・左上の位置・幅・高さをコントロールで変更できる台車。 */
export const Default = {
  render: ({ image: type, x, y, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(URLS[type]);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawCart(p, image, x, y, width, height);
      };
    })
};
