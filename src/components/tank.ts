import type p5 from "p5";

/** 水槽の画像のURL。利用側で`p5.loadImage()`に渡して読み込む */
export const TANK_IMAGE_URL =
  "https://firebasestorage.googleapis.com/v0/b/bicpema.firebasestorage.app/o/public%2Fassets%2Fimg%2Fwater-tank.png?alt=media&token=54c843b3-9823-47b0-9a66-0ad3f947afd3";

/** 水槽の元画像内で、水面の手前側の線がある帯の上端のY座標（画像を計測した値） */
const WATER_LINE_SRC_Y_START = 288;
/** 水槽の元画像内で、水面の手前側の線がある帯の下端のY座標（画像を計測した値） */
const WATER_LINE_SRC_Y_END = 312;

/**
 * 水槽の画像を、左上を基準に指定した範囲へ引き伸ばして描画する。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param image - `TANK_IMAGE_URL`から読み込んだ画像
 * @param x - 左端のX座標
 * @param y - 上端のY座標
 * @param width - 描画する幅
 * @param height - 描画する高さ
 */
export function drawTank(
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

/**
 * 水槽の画像のうち、水面の手前側の線がある帯だけを描き直す。
 * 物体を描画した後に、`drawTank()`と同じ範囲を指定して呼び出すと、
 * 水面の手前の線が物体より前面に表示され、物体が水に沈んで見える。
 * 描画状態（imageMode）は`push()`/`pop()`で閉じている。
 * @param p - p5インスタンス
 * @param image - `TANK_IMAGE_URL`から読み込んだ画像
 * @param x - `drawTank()`に指定した左端のX座標
 * @param y - `drawTank()`に指定した上端のY座標
 * @param width - `drawTank()`に指定した幅
 * @param height - `drawTank()`に指定した高さ
 */
export function drawTankWaterSurface(
  p: p5,
  image: p5.Image,
  x: number,
  y: number,
  width: number,
  height: number
): void {
  const srcHeight = WATER_LINE_SRC_Y_END - WATER_LINE_SRC_Y_START;
  const scale = height / image.height;

  p.push();
  p.imageMode(p.CORNER);
  p.image(
    image,
    x,
    y + WATER_LINE_SRC_Y_START * scale,
    width,
    srcHeight * scale,
    0,
    WATER_LINE_SRC_Y_START,
    image.width,
    srcHeight
  );
  p.pop();
}
