import {
  drawAtomDiagram,
  ATOM_DIAGRAM_IMAGE_URL
} from "@bicpema/lib/components/atom-diagram.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/原子の図",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 0, y: 80, width: 400, height: 136 }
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
      drawAtomDiagram(p, image, x, y, width, height);
    };
  });
}

/** 位置・幅・高さをコントロールで変更できる原子の図。 */
export const Default = {
  render: (args) => render(ATOM_DIAGRAM_IMAGE_URL, args)
};
