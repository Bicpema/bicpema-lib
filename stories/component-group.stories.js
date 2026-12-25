import { ComponentGroup } from "@bicpema/lib/components/component-group.js";
import { createP5Story } from "./p5-decorator.js";

export default {
  title: "描画部品/部品グループ",
  parameters: { layout: "centered" }
};

/**
 * 左右に往復する円。SimComponentのupdate/draw/reset/disposeを持つ。
 * @param {number} y - 中心のY座標
 * @param {number} speed - 1フレームの移動量（px）
 * @param {number[]} color - 塗りの色（RGB）
 * @returns {import("@bicpema/lib/components/sim-component.js").SimComponent} 部品
 */
function createBall(y, speed, color) {
  let x = 20;
  let velocity = speed;
  return {
    update() {
      x += velocity;
      if (x > 380 || x < 20) velocity = -velocity;
    },
    draw(p) {
      p.noStroke();
      p.fill(...color);
      p.circle(x, y, 30);
    },
    reset() {
      x = 20;
      velocity = speed;
    },
    dispose() {}
  };
}

/** 3つの部品をまとめて操作する。一時停止中はupdate()が呼ばれず、描画だけが続く。 */
export const Default = {
  render: () => {
    let isPaused = false;
    const group = new ComponentGroup(() => isPaused);
    group.add(createBall(70, 2, [220, 50, 50]));
    group.add(createBall(150, 3, [30, 100, 220]));
    group.add(createBall(230, 5, [40, 160, 80]));

    const root = document.createElement("div");
    root.append(
      createP5Story((p) => {
        p.setup = () => {
          p.createCanvas(400, 300);
        };
        p.draw = () => {
          p.background(245);
          group.update();
          group.draw(p);
        };
      })
    );
    const controls = document.createElement("div");
    controls.className = "mt-2 flex gap-2";
    controls.innerHTML = `
      <button type="button" class="cursor-pointer rounded bg-neutral-600 px-3 py-1.5 text-white hover:bg-neutral-500">一時停止</button>
      <button type="button" class="cursor-pointer rounded bg-red-600 px-3 py-1.5 text-white hover:bg-red-500">リセット</button>
    `;
    const [toggle, reset] = controls.querySelectorAll("button");
    toggle.addEventListener("click", () => {
      isPaused = !isPaused;
      toggle.textContent = isPaused ? "再開" : "一時停止";
    });
    reset.addEventListener("click", () => group.reset());
    root.append(controls);
    return root;
  }
};
