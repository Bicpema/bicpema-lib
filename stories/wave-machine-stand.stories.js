import {
  drawWaveMachineStand,
  WAVE_MACHINE_STAND_IMAGE_URL
} from "@bicpema/lib/components/wave-machine-stand.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/ウェーブマシンの支柱",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 160, y: 10, width: 70, height: 277 }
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
      drawWaveMachineStand(p, image, x, y, width, height);
    };
  });
}

/** 位置・幅・高さをコントロールで変更できるウェーブマシンの支柱。 */
export const Default = {
  render: (args) => render(WAVE_MACHINE_STAND_IMAGE_URL, args)
};
