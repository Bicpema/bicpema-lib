import type p5 from "p5";
import {
  CSS_COLORS,
  FONT_FAMILIES,
  RADII,
  SPACING,
  TEXT_SIZES
} from "../tokens/design-tokens.js";

/**
 * 情報パネルの見た目の共通定数。サイズ・色・余白・角丸・影・行間はここで一元管理する。
 * 文字サイズはラベル・数値・単位の3段階に絞る。
 */
export const INFO_PANEL_STYLE = {
  /** ラベルの文字サイズ */
  labelSize: TEXT_SIZES.infoLabel,
  /** 数値の文字サイズ */
  valueSize: TEXT_SIZES.infoValue,
  /** 単位の文字サイズ */
  unitSize: TEXT_SIZES.infoLabel,
  /** 数値に使う等幅フォント（桁ずれ防止） */
  numberFont: FONT_FAMILIES.infoValue,
  /** パネル内側の余白（左右） */
  paddingX: SPACING.lg,
  /** パネル内側の余白（上下） */
  paddingY: 10,
  /** 1行の高さ */
  rowHeight: 32,
  /** 角丸半径 */
  radius: RADII.xl,
  /** 画面端からの既定の余白 */
  margin: 14,
  /** 数値列の幅（等幅フォント8桁分） */
  valueWidth: 88,
  /** 単位列の幅 */
  unitWidth: 44,
  /** 数値と単位の間隔 */
  unitGap: 6,
  /** ラベル列の既定の幅 */
  labelWidth: 110,
  backgroundColor: CSS_COLORS.surface,
  borderColor: CSS_COLORS.infoBorder,
  dividerColor: CSS_COLORS.infoDivider,
  mutedColor: CSS_COLORS.infoMuted,
  valueColor: CSS_COLORS.infoValue,
  shadowColor: "rgba(0, 0, 0, 0.18)",
  shadowBlur: 8,
  shadowOffsetY: 2
} as const;

/** 情報パネルの1行 */
export interface InfoPanelRow {
  /** 項目名（例: "速度 v"） */
  label: string;
  /** 数値の文字列（呼び出し側で桁数を整形して渡す） */
  value: string;
  /** 単位（例: "m/s"） */
  unit?: string;
  /** 同じ行の2つ目の数値（例: 大きさに対する角度）。指定した行がある場合、全行が2列分の幅を確保する */
  secondValue?: string;
  /** 2つ目の数値の単位 */
  secondUnit?: string;
  /** 数値の色（既定: 通常の文字色） */
  color?: string;
  /** trueの場合、この行の上に区切り線を引く（最初の行では無視する） */
  dividerAbove?: boolean;
}

/** 情報パネルの配置・見た目のオプション */
export interface InfoPanelOptions {
  /** 基準点のX座標（既定: INFO_PANEL_STYLE.margin） */
  x?: number;
  /** 基準点のY座標（既定: INFO_PANEL_STYLE.margin） */
  y?: number;
  /** x・yがパネルのどの辺か（既定: "left"。"right"ならx座標がパネルの右端） */
  anchorX?: "left" | "right";
  /** x・yがパネルのどの辺か（既定: "top"。"bottom"ならy座標がパネルの下端） */
  anchorY?: "top" | "bottom";
  /** ラベル列の幅（既定: INFO_PANEL_STYLE.labelWidth。長いラベルがあるときに広げる） */
  labelWidth?: number;
  /** ラベルと単位に使うフォント（既定: 現在のフォント） */
  font?: p5.Font | string;
}

/** 情報パネルの配置結果 */
export interface InfoPanelLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  /** 各行の上端のY座標 */
  rowTops: number[];
  /** 列数（数値の列の数。1または2） */
  columns: number;
}

/**
 * 情報パネルの位置と大きさを計算する。描画せず、p5にも依存しない。
 * @param rows - 行のリスト
 * @param options - 配置のオプション
 * @returns 配置結果
 */
export function layoutInfoPanel(
  rows: InfoPanelRow[],
  { x, y, anchorX = "left", anchorY = "top", labelWidth }: InfoPanelOptions = {}
): InfoPanelLayout {
  const s = INFO_PANEL_STYLE;
  const columns = rows.some((r) => r.secondValue !== undefined) ? 2 : 1;
  const width =
    s.paddingX * 2 +
    (labelWidth ?? s.labelWidth) +
    (s.valueWidth + s.unitGap + s.unitWidth) * columns;
  const height = rows.length * s.rowHeight + s.paddingY * 2;
  const baseX = x ?? s.margin;
  const baseY = y ?? s.margin;
  const left = anchorX === "right" ? baseX - width : baseX;
  const top = anchorY === "bottom" ? baseY - height : baseY;
  const rowTops = rows.map((_, i) => top + s.paddingY + i * s.rowHeight);
  return { x: left, y: top, width, height, rowTops, columns };
}

/**
 * 数値と単位を1組、右端を揃えて描画する。
 * @param p - p5インスタンス
 * @param value - 数値の文字列
 * @param unit - 単位
 * @param unitRight - 単位列の右端のX座標
 * @param centerY - 行の中心のY座標
 * @param color - 数値の色
 * @param font - ラベル・単位のフォント
 */
function drawValueCell(
  p: p5,
  value: string,
  unit: string | undefined,
  unitRight: number,
  centerY: number,
  color: string,
  font: p5.Font | string | undefined
) {
  const s = INFO_PANEL_STYLE;
  const valueRight = unitRight - s.unitWidth - s.unitGap;
  p.push();
  p.noStroke();
  p.textAlign(p.RIGHT, p.CENTER);
  p.textFont(s.numberFont);
  p.textStyle(p.BOLD);
  p.textSize(s.valueSize);
  p.fill(color);
  p.text(value, valueRight, centerY);
  p.pop();

  if (!unit) return;
  p.push();
  p.noStroke();
  p.textAlign(p.LEFT, p.CENTER);
  if (font) p.textFont(font);
  p.textSize(s.unitSize);
  p.fill(s.mutedColor);
  p.text(unit, valueRight + s.unitGap, centerY);
  p.pop();
}

/**
 * 背景の影つきの白いカードを描画する。
 * @param p - p5インスタンス
 * @param layout - 配置結果
 */
function drawCard(p: p5, { x, y, width, height }: InfoPanelLayout) {
  const s = INFO_PANEL_STYLE;
  p.push();
  const ctx = p.drawingContext as CanvasRenderingContext2D;
  ctx.shadowColor = s.shadowColor;
  ctx.shadowBlur = s.shadowBlur;
  ctx.shadowOffsetY = s.shadowOffsetY;
  p.fill(s.backgroundColor);
  p.stroke(s.borderColor);
  p.strokeWeight(1);
  p.rect(x, y, width, height, s.radius);
  p.pop();
}

/**
 * 行の上の区切り線を描画する。
 * @param p - p5インスタンス
 * @param left - 左端のX座標
 * @param right - 右端のX座標
 * @param y - 線のY座標
 */
function drawDivider(p: p5, left: number, right: number, y: number) {
  p.push();
  p.stroke(INFO_PANEL_STYLE.dividerColor);
  p.strokeWeight(1);
  p.line(left, y, right, y);
  p.pop();
}

/**
 * 項目名を左揃えで描画する。
 * @param p - p5インスタンス
 * @param label - 項目名
 * @param left - 左端のX座標
 * @param centerY - 行の中心のY座標
 * @param font - フォント
 */
function drawLabel(
  p: p5,
  label: string,
  left: number,
  centerY: number,
  font: p5.Font | string | undefined
) {
  const s = INFO_PANEL_STYLE;
  p.push();
  p.noStroke();
  p.textAlign(p.LEFT, p.CENTER);
  if (font) p.textFont(font);
  p.textSize(s.labelSize);
  p.fill(s.mutedColor);
  p.text(label, left, centerY);
  p.pop();
}

/**
 * 1行分（区切り線・項目名・数値と単位）を描画する。
 * @param p - p5インスタンス
 * @param row - 行
 * @param top - 行の上端のY座標
 * @param layout - 配置結果
 * @param font - ラベル・単位のフォント
 * @param hasDivider - 行の上に区切り線を引く場合は `true`
 */
function drawRow(
  p: p5,
  row: InfoPanelRow,
  top: number,
  { x, width, columns }: InfoPanelLayout,
  font: p5.Font | string | undefined,
  hasDivider: boolean
) {
  const s = INFO_PANEL_STYLE;
  const left = x + s.paddingX;
  const right = x + width - s.paddingX;
  const firstUnitRight =
    columns === 2 ? right - (s.valueWidth + s.unitGap + s.unitWidth) : right;
  const centerY = top + s.rowHeight / 2;
  const color = row.color ?? s.valueColor;

  if (hasDivider) drawDivider(p, left, right, top);
  drawLabel(p, row.label, left, centerY, font);
  drawValueCell(p, row.value, row.unit, firstUnitRight, centerY, color, font);
  if (row.secondValue !== undefined) {
    drawValueCell(
      p,
      row.secondValue,
      row.secondUnit,
      right,
      centerY,
      color,
      font
    );
  }
}

/**
 * 情報パネル（影つきの白いカードに「ラベル・数値・単位」の行を並べたもの）を描画する。
 * 数値は等幅フォントの太字で右揃えにし、値が変わっても桁がぶれないようにする。
 * 描画状態（fill/stroke/textSizeなど）は`push()`/`pop()`で閉じており、呼び出し側へ副作用を残さない。
 * @param p - p5インスタンス
 * @param rows - 行のリスト
 * @param options - 配置のオプション
 * @returns 配置結果（パネルが覆う範囲の確認などに使える）
 */
export function drawInfoPanel(
  p: p5,
  rows: InfoPanelRow[],
  options: InfoPanelOptions = {}
): InfoPanelLayout {
  const layout = layoutInfoPanel(rows, options);
  drawCard(p, layout);
  rows.forEach((row, i) => {
    const hasDivider = i > 0 && !!row.dividerAbove;
    drawRow(p, row, layout.rowTops[i], layout, options.font, hasDivider);
  });
  return layout;
}
