import type p5 from "p5";

/** 点線の見た目に関するオプション */
export interface DashedLineStyle {
  /** 線の太さ（既定: 1.5） */
  weight?: number;
  /** 線分1本の長さ（既定: 8） */
  dashLength?: number;
  /** 線分どうしの間隔（既定: 6） */
  gapLength?: number;
}

/** 長さがこの値未満の点線は描画しない（px） */
const MIN_DASHED_LENGTH = 1;

/**
 * 始点から終点まで点線を描画する。長さが極端に短い場合は何も描画しない。
 * 描画状態（stroke/strokeWeight）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param fromX - 始点のX座標
 * @param fromY - 始点のY座標
 * @param toX - 終点のX座標
 * @param toY - 終点のY座標
 * @param color - 線の色
 * @param style - 見た目のオプション
 */
export function drawDashedLine(
  p: p5,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: p5.Color,
  { weight = 1.5, dashLength = 8, gapLength = 6 }: DashedLineStyle = {}
): void {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const len = Math.hypot(dx, dy);
  if (len < MIN_DASHED_LENGTH) return;

  const ux = dx / len;
  const uy = dy / len;
  let d = 0;
  let drawing = true;
  p.push();
  p.stroke(color);
  p.strokeWeight(weight);
  while (d < len) {
    const segLen = Math.min(drawing ? dashLength : gapLength, len - d);
    if (drawing) {
      p.line(
        fromX + ux * d,
        fromY + uy * d,
        fromX + ux * (d + segLen),
        fromY + uy * (d + segLen)
      );
    }
    d += segLen;
    drawing = !drawing;
  }
  p.pop();
}
