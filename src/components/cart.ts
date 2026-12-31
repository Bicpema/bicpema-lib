import type p5 from "p5";

/** 台車の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const SIMPLE_TROLLEY_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fsimple-trolley.png?alt=media&token=f614f2c8-188e-4d34-807c-d48ffd21d95c";

/** 力学台車の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const REAL_TROLLEY_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Freal-trolley.png?alt=media&token=dd68620c-22aa-43e7-9963-dc953989662e";

/**
 * 台車の画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `SIMPLE_TROLLEY_IMAGE_URL`・`REAL_TROLLEY_IMAGE_URL`から読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawCart(
  p: p5,
  image: p5.Image,
  x: number,
  y: number,
  width: number,
  height: number
): void {
  p.push();
  p.imageMode(p.CORNER);
  p.image(image, x, y, width, height);
  p.pop();
}
