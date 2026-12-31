import {
  drawCoil,
  COIL1_IMAGE_URL,
  COIL2_IMAGE_URL
} from "@bicpema/lib/components/coil.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/コイル",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 100 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 80 } }
  },
  args: { x: 40, width: 320, height: 20 }
};

/** 左端の位置・幅・高さをコントロールで変更できる一次コイルと二次コイル。 */
export const Default = {
  render: ({ x, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let coil1;
      /** @type {import("p5").Image} */
      let coil2;
      p.setup = async () => {
        p.createCanvas(400, 300);
        [coil1, coil2] = await Promise.all([
          p.loadImage(COIL1_IMAGE_URL),
          p.loadImage(COIL2_IMAGE_URL)
        ]);
      };
      p.draw = () => {
        p.background(255);
        drawCoil(p, coil1, x, 100, width, height);
        drawCoil(p, coil2, x, 180, width, height);
      };
    })
};
