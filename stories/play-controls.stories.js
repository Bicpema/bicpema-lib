import {
  bindResetControl,
  bindStartStopControls,
  bindToggleControls
} from "@bicpema/lib/ui/play-controls.js";
import tagHtml from "./play-controls.html?bicpema";

/**
 * コンテナ内の要素をp.select()相当で取得するスタブを返す。
 * bindToggleControls()が受け取るp5インスタンスの代わりに使う。
 * @param {ParentNode} root - 検索対象のルート要素
 * @returns {{ select: (selector: string) => { elt: Element | null } | null }} p5のselect()を模したスタブ
 */
function createSelectStub(root) {
  return {
    select: (selector) => {
      const elt = root.querySelector(selector);
      return elt ? { elt } : null;
    }
  };
}

export default {
  title: "UI/再生・リセットボタン",
  parameters: { layout: "centered" }
};

/** 左下に配置する再生操作エリア。開始/一時停止のトグルとリセットを確認できる。 */
export const Toggle = {
  render: () => {
    const root = document.createElement("div");
    root.className = "flex gap-2";
    root.innerHTML = `
      <button type="button" class="btn-primary cursor-pointer" id="playPauseButton">開始</button>
      <button type="button" class="btn-neutral cursor-pointer" id="resetButton">リセット</button>
    `;
    let isPlaying = false;
    const { toggleButton } = bindToggleControls(createSelectStub(root), {
      toggleSelector: "#playPauseButton",
      resetSelector: "#resetButton",
      onToggle: () => {
        isPlaying = !isPlaying;
        toggleButton.elt.textContent = isPlaying ? "一時停止" : "開始";
      },
      onReset: () => {
        isPlaying = false;
        toggleButton.elt.textContent = "開始";
      }
    });
    return root;
  }
};

/**
 * ボタンと状態表示を並べた枠を作る。
 * @param {string} buttons - ボタンのHTML
 * @param {string} status - 状態表示の初期値
 * @returns {{ root: HTMLElement, setStatus: (text: string) => void }} 枠と状態表示の更新関数
 */
function createControls(buttons, status) {
  const root = document.createElement("div");
  root.className = "flex items-center gap-2 text-neutral-900";
  root.innerHTML = `${buttons}<output class="ml-2 w-24">${status}</output>`;
  const output = root.querySelector("output");
  return {
    root,
    setStatus: (text) => {
      output.textContent = text;
    }
  };
}

const RESET_BUTTON =
  '<button type="button" class="btn-neutral cursor-pointer" id="resetButton">リセット</button>';

/** 開始と停止が別のボタンの構成（`bindStartStopControls()`）。 */
export const StartStop = {
  render: () => {
    const { root, setStatus } = createControls(
      `<button type="button" class="btn-primary cursor-pointer" id="startButton">開始</button>
      <button type="button" class="btn-primary cursor-pointer" id="stopButton">停止</button>
      ${RESET_BUTTON}`,
      "初期状態"
    );
    bindStartStopControls(createSelectStub(root), {
      startSelector: "#startButton",
      stopSelector: "#stopButton",
      resetSelector: "#resetButton",
      onStart: () => setStatus("再生中"),
      onStop: () => setStatus("停止中"),
      onReset: () => setStatus("初期状態")
    });
    return root;
  }
};

/** リセットボタンのみの構成（`bindResetControl()`）。 */
export const ResetOnly = {
  render: () => {
    let count = 0;
    const { root, setStatus } = createControls(RESET_BUTTON, "リセット0回");
    bindResetControl(createSelectStub(root), {
      resetSelector: "#resetButton",
      onReset: () => {
        count += 1;
        setStatus(`リセット${count}回`);
      }
    });
    return root;
  }
};

/** `<bicpema-play-controls>` タグ（`mode`は既定・`start-stop`・`reset`）。 */
export const Tag = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const root = document.createElement("div");
    root.innerHTML = tagHtml;
    return root;
  }
};
