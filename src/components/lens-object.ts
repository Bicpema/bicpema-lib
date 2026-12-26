import type p5 from "p5";

/** ろうそくの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const CANDLE_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FcandleImg.png?alt=media&token=bd84d70f-cd4a-4982-ad30-14aa8fc3d623";

/** 文字Fの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const LETTER_F_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FfImg.png?alt=media&token=11fe7f35-31c9-4c5e-900f-a5f36ecfd2bc";

/** LEDの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const LED_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FledImg.png?alt=media&token=b8959687-c7c6-4734-907b-7aedd30bee0f";

/**
 * レンズの物体の画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `CANDLE_IMAGE_URL`・`LETTER_F_IMAGE_URL`・`LED_IMAGE_URL`のいずれかから読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawLensObject(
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
