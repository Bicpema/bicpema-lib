import { initModal } from "@bicpema/lib/bicpema-modal-controller.js";
import html from "./settings-modal.html?bicpema";
import darkHtml from "./settings-modal-dark.html?bicpema";
import darkWideHtml from "./settings-modal-dark-wide.html?bicpema";

/**
 * 設定ボタンと設定モーダルを描画し、開閉を有効にする。
 * @param {Record<string, string>} args - 未使用（Storybookの引数）
 * @param {{ id: string }} context - Storybookのコンテキスト
 * @param {string} [markup] - 設定ボタンと設定モーダルのHTML
 * @returns {HTMLElement} ストーリーのルート要素
 */
function render(args, { id }, markup = html) {
  const root = document.createElement("div");
  // 同一ページに複数のstoryが残らないよう、storyごとにidを分ける
  root.innerHTML = markup.replaceAll("simulationSettingModal", `${id}-modal`);
  root.className = "relative h-[480px] w-full";
  queueMicrotask(() =>
    initModal({
      openSelectors: `#${id}-root .settings-modal-open`,
      modalSelector: `#${id}-modal`,
      closeSelectors: `#${id}-modal .modal-close`
    })
  );
  root.id = `${id}-root`;
  return root;
}

export default {
  title: "UI/設定ボタンと設定モーダル",
  parameters: { layout: "fullscreen" }
};

/** 白背景のモーダル（既定）。 */
export const Light = { render: (args, context) => render(args, context) };

/** `variant="dark"`の暗色パネル。背景は暗くしない。 */
export const Dark = {
  render: (args, context) => render(args, context, darkHtml)
};

/** `panel-class`で暗色パネルの幅を変更した例。 */
export const DarkWide = {
  render: (args, context) => render(args, context, darkWideHtml)
};
