import {
  drawCar,
  YELLOW_MODEL_CAR_IMAGE_URL,
  RED_MODEL_CAR_IMAGE_URL,
  YELLOW_CAR_IMAGE_URL
} from "@bicpema/lib/components/car.js";
import { createP5Story } from "./p5-decorator.js";

const URLS = {
  yCar: YELLOW_MODEL_CAR_IMAGE_URL,
  rCar: RED_MODEL_CAR_IMAGE_URL,
  yellowCar: YELLOW_CAR_IMAGE_URL
};

export default {
  title: "描画部品/車",
  parameters: { layout: "centered" },
  argTypes: {
    image: {
      control: { type: "select" },
      options: ["yCar", "rCar", "yellowCar"]
    },
    x: { control: { type: "range", min: 0, max: 300 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { image: "yCar", x: 80, y: 100, width: 240, height: 100 }
};

/** 画像の種類・左上の位置・幅・高さをコントロールで変更できる車。 */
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
        drawCar(p, image, x, y, width, height);
      };
    })
};
