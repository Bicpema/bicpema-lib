// cspell:ignore Remocon
import type p5 from "p5";

/** 屈折率を操作するリモコンの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const REFRACTIVE_INDEX_REMOTE_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Frefraction%2FnRemocon.png?alt=media&token=5777700a-453e-4416-a110-bad723a98401";

/** 回転角を操作するリモコンの画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const ROTATION_ANGLE_REMOTE_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Frefraction%2FrotateRemocon.png?alt=media&token=d23133ee-6729-4f07-829f-64cbf5eefec5";

/**
 * リモコンの画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `REFRACTIVE_INDEX_REMOTE_IMAGE_URL` または `ROTATION_ANGLE_REMOTE_IMAGE_URL`から読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawRemoteControl(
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
