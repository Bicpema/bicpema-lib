import {
  drawTank,
  drawTankWaterSurface,
  TANK_IMAGE_URL
} from "@bicpema/lib/components/tank.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/水槽",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 300 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } },
    objectY: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 40, y: 25, width: 320, height: 250, objectY: 90 }
};

/** 水槽の範囲と物体の高さをコントロールで変更でき、物体が水に沈んで見える表現を確認できる。 */
export const Default = {
  render: ({ x, y, width, height, objectY }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(TANK_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawTank(p, image, x, y, width, height);
        p.fill(150);
        p.rect(x + width / 2 - 25, objectY, 50, 60);
        drawTankWaterSurface(p, image, x, y, width, height);
      };
    })
};
