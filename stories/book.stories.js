import { drawBook, BOOK_IMAGE_URL } from "@bicpema/lib/components/book.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/本",
  parameters: { layout: "centered" },
  argTypes: {
    x: { control: { type: "range", min: 0, max: 400 } },
    y: { control: { type: "range", min: 0, max: 300 } },
    width: { control: { type: "range", min: 0, max: 400 } },
    height: { control: { type: "range", min: 0, max: 300 } }
  },
  args: { x: 100, y: 100, width: 200, height: 100 }
};

/** 位置・大きさをコントロールで変更できる本。 */
export const Default = {
  render: ({ x, y, width, height }) =>
    createP5Story((p) => {
      /** @type {import("p5").Image} */
      let image;
      p.preload = () => {
        image = p.loadImage(BOOK_IMAGE_URL);
      };
      p.setup = () => {
        p.createCanvas(400, 300);
      };
      p.draw = () => {
        p.background(255);
        drawBook(p, image, x, y, width, height);
      };
    })
};
