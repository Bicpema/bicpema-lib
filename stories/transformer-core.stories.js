import {
  drawTransformerCore,
  TRANSFORMER_CORE_IMAGE_URL
} from "@bicpema/lib/components/transformer-core.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/変圧器の鉄心",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 50, width: 300, height: 284 }
};

/** 左端の位置・幅・高さをコントロールで変更できる変圧器の鉄心。 */
export const Default = {
  render: ({ x, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(TRANSFORMER_CORE_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawTransformerCore(p, image, x, 8, width, height);
      };
    })
};
