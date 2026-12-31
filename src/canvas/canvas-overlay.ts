/** canvas上の矩形（仮想座標） */
export interface OverlayRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * HTML要素を、canvas上の矩形に重ねて配置する。グラフのようにcanvasの外で描画する要素に使う。
 * 要素は `position: absolute` で、canvasと同じ `offsetParent` を持つこと。
 * @param canvas - 基準のcanvas要素
 * @param element - 配置する要素
 * @param rect - 仮想座標の矩形
 * @param scale - 仮想座標からCSSピクセルへの倍率
 * @param offset - 仮想座標の原点の位置（canvasの左上からのCSSピクセル。省略時: 左上）
 */
export function placeOnCanvas(
  canvas: HTMLElement,
  element: HTMLElement,
  rect: OverlayRect,
  scale: number,
  offset: { x: number; y: number } = { x: 0, y: 0 }
): void {
  Object.assign(element.style, {
    left: `${canvas.offsetLeft + offset.x + rect.x * scale}px`,
    top: `${canvas.offsetTop + offset.y + rect.y * scale}px`,
    width: `${rect.width * scale}px`,
    height: `${rect.height * scale}px`
  });
}
