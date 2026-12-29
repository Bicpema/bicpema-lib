import type p5 from "p5";
import { COLOR_CHANNELS, TEXT_SIZES } from "../tokens/design-tokens.js";

/** 角度の円弧の見た目に関するオプション */
export interface AngleArcStyle {
  /** 円弧の色（既定: 半透明の濃い灰色） */
  color?: p5.Color;
  /** ラベルの色（既定: `color`を指定した場合は同じ色、指定しない場合は濃い灰色） */
  labelColor?: p5.Color;
  /** 円弧の線の太さ（既定: 1.5） */
  weight?: number;
  /** 表示するラベル（既定: `"θ"`。空文字を指定すると表示しない） */
  label?: string;
  /** ラベルの文字サイズ（既定: 14） */
  labelFontSize?: number;
  /** 円弧からラベルまでの距離（既定: 14） */
  labelOffset?: number;
}

/** 角度の大きさがこの値未満の場合は描画しない（rad） */
const MIN_ARC_ANGLE = 0.02;

/**
 * 0の向き（右向き）から指定した角度までの円弧と、その中央の外側にラベルを描画する。
 * 角度の大きさが極端に小さい場合は何も描画しない。
 * p5の角度の単位は`RADIANS`（既定）を前提とする。
 * 描画状態（fill/stroke/textSize/textAlignなど）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param x - 中心のX座標
 * @param y - 中心のY座標
 * @param angle - 角度（ラジアン。反時計回りが正。大きさは2π未満）
 * @param radius - 円弧の半径
 * @param style - 見た目のオプション
 */
export function drawAngleArc(
  p: p5,
  x: number,
  y: number,
  angle: number,
  radius: number,
  {
    color,
    labelColor,
    weight = 1.5,
    label = "θ",
    labelFontSize = TEXT_SIZES.canvasLabel,
    labelOffset = 14
  }: AngleArcStyle = {}
): void {
  if (Math.abs(angle) < MIN_ARC_ANGLE) return;

  p.push();
  p.noFill();
  p.stroke(color ?? p.color(...COLOR_CHANNELS.canvasAngleArc));
  p.strokeWeight(weight);
  // p5のarcは開始角から終了角へ時計回りに描くため、符号を反転して小さい方を開始角にする
  p.arc(x, y, radius * 2, radius * 2, Math.min(-angle, 0), Math.max(-angle, 0));

  if (label) {
    const midAngle = -angle / 2;
    p.noStroke();
    p.fill(labelColor ?? color ?? p.color(...COLOR_CHANNELS.canvasAngleLabel));
    p.textSize(labelFontSize);
    p.textAlign(p.CENTER, p.CENTER);
    p.text(
      label,
      x + (radius + labelOffset) * Math.cos(midAngle),
      y + (radius + labelOffset) * Math.sin(midAngle)
    );
  }
  p.pop();
}
