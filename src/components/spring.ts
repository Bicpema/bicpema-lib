import type p5 from "p5";

/** ばねの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const SPRING_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FspringImg.png?alt=media&token=39da612a-739a-4bc2-bde0-2429d1f4ef7d";

/**
 * ばねの画像を、上端の中央を基準に、指定した長さへ伸縮させて描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `SPRING_IMAGE_URL`から読み込んだ画像
 * @param x - 上端の中央のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param length - ばねの長さ（描画する高さ）
 */
export function drawSpring(
  p: p5,
  image: p5.Image,
  x: number,
  y: number,
  width: number,
  length: number
): void {
  p.push();
  p.imageMode(p.CORNER);
  p.image(image, x - width / 2, y, width, length);
  p.pop();
}
