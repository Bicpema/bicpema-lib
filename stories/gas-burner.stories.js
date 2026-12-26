import {
  drawGasBurner,
  GAS_BURNER_IMAGE_URL
} from "@bicpema/lib/components/gas-burner.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/ガスバーナー",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 148, width: 105, height: 256 }
};

/** 左端の位置・幅・高さをコントロールで変更できるガスバーナー。 */
export const Default = {
  render: ({ x, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(GAS_BURNER_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawGasBurner(p, image, x, 22, width, height);
      };
    })
};
