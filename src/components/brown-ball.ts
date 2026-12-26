import type p5 from "p5";

/** 茶色の球の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const BROWN_BALL_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FbrownBall.png?alt=media&token=573180c7-0aff-40cd-b31c-51b5e83dda2e";

/**
 * 茶色の球の画像を、中心を基準に指定した直径で描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `BROWN_BALL_IMAGE_URL`から読み込んだ画像
 * @param x - 中心のX座標
 * @param y - 中心のY座標
 * @param diameter - 描画する直径
 */
export function drawBrownBall(
  p: p5,
  image: p5.Image,
  x: number,
  y: number,
  diameter: number
): void {
  p.push();
  p.imageMode(p.CENTER);
  p.image(image, x, y, diameter, diameter);
  p.pop();
}
