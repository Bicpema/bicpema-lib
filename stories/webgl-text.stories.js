import { drawWebglText } from "@bicpema/lib/components/webgl-text.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/WEBGLテキスト",
  parameters: { layout: "centered" },
  argTypes: {
    text: { control: "text" },
    size: { control: { type: "range", min: 10, max: 64 } },
    color: { control: "color" },
    align: { control: "select", options: ["left", "center", "right"] },
    baseline: {
      control: "select",
      options: ["alphabetic", "middle", "top"]
    }
  },
  args: {
    text: "速度 v = 9.8 m/s",
    size: 32,
    color: "#1e64dc",
    align: "center",
    baseline: "alphabetic"
  }
};

/** 赤い十字が指定位置。alignとbaselineで位置に対する文字の揃え方が変わる。下段はslotを指定した数値表示。 */
export const Default = {
  render: ({ text, size, color, align, baseline }) =>
    createP5Story((p) => {
      p.setup = () => {
        p.createCanvas(400, 300, p.WEBGL);
      };
      p.draw = () => {
        p.background(255);
        p.stroke(220, 50, 50);
        p.line(-10, 0, 10, 0);
        p.line(0, -10, 0, 10);
        const rgb = p.color(color);
        drawWebglText(p, text, 0, 0, 0, {
          size,
          color: [p.red(rgb), p.green(rgb), p.blue(rgb)],
          align,
          baseline
        });
        drawWebglText(p, `frame: ${p.frameCount}`, 0, 100, 0, {
          size: 18,
          slot: "frame"
        });
      };
    })
};
