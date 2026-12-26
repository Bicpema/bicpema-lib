import type p5 from "p5";

/** 凸レンズの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const CONVEX_LENS_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FconvexLensImg.png?alt=media&token=f1ead4c8-c3d6-48e5-9ce0-9d58472ddc4e";

/** 凹レンズの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const CONCAVE_LENS_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FconcaveLensImg.png?alt=media&token=532033e6-c0c0-42bd-9233-299598280f91";

/**
 * レンズの画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `CONVEX_LENS_IMAGE_URL`・`CONCAVE_LENS_IMAGE_URL`のいずれかから読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawLens(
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
