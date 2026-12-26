import type p5 from "p5";

/** 黄色の模型自動車の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const YELLOW_MODEL_CAR_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FyCar.png?alt=media&token=fa3ee043-5471-41d7-bb7f-93ac1eca46f1";

/** 赤色の模型自動車の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const RED_MODEL_CAR_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FrCar.png?alt=media&token=7caf11af-6f62-4437-89b8-d5787c7accb8";

/** 黄色の自動車の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const YELLOW_CAR_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2FyellowCar.png?alt=media&token=1fb005bb-7540-4b23-8c1c-330973d4d243";

/**
 * 車の画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `YELLOW_MODEL_CAR_IMAGE_URL`・`RED_MODEL_CAR_IMAGE_URL`・`YELLOW_CAR_IMAGE_URL`から読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawCar(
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
