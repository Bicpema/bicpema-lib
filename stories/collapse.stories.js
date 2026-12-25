import { initCollapse } from "@bicpema/lib/bicpema-modal-controller.js";

export default {
  title: "UI/開閉表示",
  parameters: { layout: "centered" }
};

/** ボタンで対象の表示・非表示を切り替える。ボタンの`aria-expanded`も連動する。 */
export const Default = {
  render: (args, { id }) => {
    const root = document.createElement("div");
    root.className = "h-[160px] w-[320px] text-neutral-900";
    root.innerHTML = `
      <button type="button" class="cursor-pointer rounded bg-neutral-600 px-3 py-1.5 text-white hover:bg-neutral-500" id="${id}-toggle">詳細を表示</button>
      <div class="mt-2 hidden rounded border border-neutral-300 bg-white p-3" id="${id}-target">
        開閉する内容です。
      </div>
    `;
    // DOMに追加された後で要素を取得できるようにする
    queueMicrotask(() =>
      initCollapse({
        toggleSelectors: `#${id}-toggle`,
        targetSelector: `#${id}-target`
      })
    );
    return root;
  }
};
