import type p5 from "p5";

/** ウェーブマシンの支柱の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const WAVE_MACHINE_STAND_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fcommon%2Fstopper.png?alt=media&token=c0470026-cb1a-42c5-b814-539ea0961917";

/**
 * ウェーブマシンの支柱の画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `WAVE_MACHINE_STAND_IMAGE_URL`から読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawWaveMachineStand(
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
