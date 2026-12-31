/// <reference types="vite/client" />
import arrowClockwise from "bootstrap-icons/icons/arrow-clockwise.svg?raw";
import barChartFill from "bootstrap-icons/icons/bar-chart-fill.svg?raw";
import pauseFill from "bootstrap-icons/icons/pause-fill.svg?raw";
import playFill from "bootstrap-icons/icons/play-fill.svg?raw";

const ICONS = {
  "arrow-clockwise": arrowClockwise,
  "bar-chart-fill": barChartFill,
  "pause-fill": pauseFill,
  "play-fill": playFill
};

/** ボタンで使えるアイコン名 */
export type ButtonIconName = keyof typeof ICONS;

// src/vite/ui-tags.jsのBUTTON_ICON_CLASSと値を揃える
const ICON_CLASS = "inline-block h-[1em] w-[1em] align-[-0.125em]";

/**
 * アイコンと文言を並べたボタンの中身を返す。
 * `p5.Element.html()`や`innerHTML`に渡す（`textContent`では文字列がそのまま表示される）。
 * @param name - Bootstrap Iconsのアイコン名
 * @param text - ボタンの文言。HTMLとして解釈されるため、固定の文字列を渡す
 * @returns ボタンに設定するHTML
 */
export function iconLabelHtml(name: ButtonIconName, text: string): string {
  const svg = ICONS[name]
    .trim()
    .replace('class="', `aria-hidden="true" class="${ICON_CLASS} `);
  return `${svg} ${text}`;
}
