import { initOffcanvas } from "@bicpema/lib/ui/offcanvas.js";

export default {
  title: "UI/オフキャンバス",
  parameters: { layout: "fullscreen" }
};

/** 左から現れるパネル。「×」ボタン・パネルの外側のクリック・Escapeキーで閉じる。 */
export const Default = {
  render: (args, { id }) => {
    // パネルは固定表示のため、transformで固定の基準をこの枠にする
    const root = document.createElement("div");
    root.className =
      "relative h-[320px] w-full overflow-hidden bg-neutral-100 p-4 text-neutral-900 [transform:translateZ(0)]";
    // .offcanvasの見た目は呼び出し側で定義するため、シミュレーションと同じクラスを指定する
    root.innerHTML = `
      <button type="button" class="cursor-pointer rounded-full bg-bicpema-primary px-3 py-2 text-bicpema-on-primary hover:bg-bicpema-primary-hover" id="${id}-open">凡例を表示</button>
      <div
        class="offcanvas fixed top-0 bottom-0 left-0 z-[1200] w-[320px] max-w-[90vw] -translate-x-full overflow-y-auto bg-white shadow-[2px_0_8px_rgba(0,0,0,0.15)] transition-transform duration-200 ease-in-out [&.is-open]:translate-x-0"
        id="${id}-panel"
        role="dialog"
        aria-labelledby="${id}-label"
        aria-hidden="true"
      >
        <div class="flex items-center justify-between border-b border-neutral-200 p-3">
          <p class="m-0 font-semibold" id="${id}-label">凡例</p>
          <button type="button" class="offcanvas-close cursor-pointer text-xl leading-none text-neutral-500 hover:text-neutral-700" aria-label="閉じる">&times;</button>
        </div>
        <p class="p-3">パネルの内容です。</p>
      </div>
    `;
    // DOMに追加された後で要素を取得できるようにする
    queueMicrotask(() =>
      initOffcanvas({
        openSelectors: `#${id}-open`,
        offcanvasSelector: `#${id}-panel`,
        closeSelectors: `#${id}-panel .offcanvas-close`
      })
    );
    return root;
  }
};
