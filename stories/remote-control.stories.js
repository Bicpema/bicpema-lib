import {
  drawRemoteControl,
  REFRACTIVE_INDEX_REMOTE_IMAGE_URL,
  ROTATION_ANGLE_REMOTE_IMAGE_URL
} from "@bicpema/lib/components/remote-control.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/リモコン",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 50, y: 100, width: 301, height: 101 }
};

/**
 * 指定したURLの画像を読み込んで描画するstoryを作る。
 * @param {string} url
 * @param {{ x: number, y: number, width: number, height: number }} args
 */
function render(url, { x, y, width, height }) {
  return createP5Story((p) => {
    /** @type {import("p5").Image} */
    let image;
    p.preload = () => {
      image = p.loadImage(url);
    };
    p.setup = () => {
      p.createCanvas(400, 300);
    };
    p.draw = () => {
      p.background(255);
      drawRemoteControl(p, image, x, y, width, height);
    };
  });
}

/** 位置・幅・高さをコントロールで変更できる屈折率を操作するリモコン。 */
export const RefractiveIndex = {
  render: (args) => render(REFRACTIVE_INDEX_REMOTE_IMAGE_URL, args)
};

/** 位置・幅・高さをコントロールで変更できる回転角を操作するリモコン。 */
export const RotationAngle = {
  render: (args) => render(ROTATION_ANGLE_REMOTE_IMAGE_URL, args)
};
