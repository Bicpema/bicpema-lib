import { initTabs } from "@bicpema/lib/bicpema-modal-controller.js";

export default {
  title: "UI/タブ",
  parameters: { layout: "centered" }
};

// .nav-linkの見た目は呼び出し側で定義するため、シミュレーションと同じクラスを指定する
const TAB_CLASS =
  "nav-link inline-block cursor-pointer rounded-t-md border border-transparent px-4 py-2 text-[#495057] no-underline hover:border-t-[#e9ecef] hover:border-x-[#e9ecef] hover:border-b-[#dee2e6] [&.active]:border-t-[#dee2e6] [&.active]:border-x-[#dee2e6] [&.active]:border-b-white [&.active]:bg-white [&.active]:font-bold";

/** タブをクリックすると、対応するペインだけを表示する。 */
export const Default = {
  render: (args, { id }) => {
    const labels = ["グラフ", "表", "説明"];
    const root = document.createElement("div");
    root.className = "h-[180px] w-[360px] bg-white text-neutral-900";
    root.innerHTML = `
      <div class="nav-tabs flex border-b border-[#dee2e6]">
        ${labels.map((label, i) => `<a class="${TAB_CLASS}" href="#${id}-pane${i}">${label}</a>`).join("")}
      </div>
      ${labels.map((label, i) => `<div class="p-3" id="${id}-pane${i}">${label}タブの内容です。</div>`).join("")}
    `;
    // DOMに追加された後で要素を取得できるようにする
    queueMicrotask(() => initTabs({ tabSelector: `[href^="#${id}-pane"]` }));
    return root;
  }
};
