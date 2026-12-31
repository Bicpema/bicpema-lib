// このファイルはDESIGN.mdから生成しています。直接編集せず、`npm run build:tokens`で更新してください。

/** 色（0〜255のRGB。半透明の色は4つ目がアルファ値）。`p.color()`に渡す */
export const COLOR_CHANNELS = {
  primary: [0, 117, 149],
  primaryHover: [0, 95, 120],
  onPrimary: [255, 255, 255],
  danger: [193, 0, 7],
  dangerHover: [159, 7, 18],
  surface: [255, 255, 255],
  onSurface: [23, 23, 23],
  surfaceInverse: [23, 23, 23],
  onSurfaceInverse: [255, 255, 255],
  onSurfaceInverseMuted: [212, 212, 212],
  surfaceInverseHover: [64, 64, 64],
  surfaceHover: [245, 245, 245],
  border: [229, 229, 229],
  borderInput: [212, 212, 212],
  borderOutline: [161, 161, 161],
  borderInverse: [64, 64, 64],
  spinnerTrack: [82, 82, 82],
  iconMuted: [115, 115, 115],
  iconMutedHover: [64, 64, 64],
  buttonNeutral: [82, 82, 82],
  buttonNeutralHover: [115, 115, 115],
  modalPanel: [0, 0, 0, 230],
  modalPanelBorder: [255, 255, 255, 77],
  scrim: [0, 0, 0, 128],
  infoBorder: [209, 213, 220],
  infoDivider: [229, 231, 235],
  infoMuted: [106, 114, 130],
  infoValue: [16, 24, 40],
  canvasAxis: [0, 0, 0],
  canvasAxisLine: [100, 100, 100],
  canvasTickLabel: [80, 80, 80],
  canvasTitle: [60, 60, 60],
  canvasAngleArc: [80, 80, 80, 200],
  canvasAngleLabel: [60, 60, 60],
  canvasGrid: [168, 206, 221],
  canvasPlotBackground: [250, 250, 250],
  canvasPlotBorder: [180, 180, 180],
  spinner: [0, 117, 149]
} as const;

/** 色（CSSの`rgb()`・`rgba()`表記） */
export const CSS_COLORS = {
  primary: "rgb(0, 117, 149)",
  primaryHover: "rgb(0, 95, 120)",
  onPrimary: "rgb(255, 255, 255)",
  danger: "rgb(193, 0, 7)",
  dangerHover: "rgb(159, 7, 18)",
  surface: "rgb(255, 255, 255)",
  onSurface: "rgb(23, 23, 23)",
  surfaceInverse: "rgb(23, 23, 23)",
  onSurfaceInverse: "rgb(255, 255, 255)",
  onSurfaceInverseMuted: "rgb(212, 212, 212)",
  surfaceInverseHover: "rgb(64, 64, 64)",
  surfaceHover: "rgb(245, 245, 245)",
  border: "rgb(229, 229, 229)",
  borderInput: "rgb(212, 212, 212)",
  borderOutline: "rgb(161, 161, 161)",
  borderInverse: "rgb(64, 64, 64)",
  spinnerTrack: "rgb(82, 82, 82)",
  iconMuted: "rgb(115, 115, 115)",
  iconMutedHover: "rgb(64, 64, 64)",
  buttonNeutral: "rgb(82, 82, 82)",
  buttonNeutralHover: "rgb(115, 115, 115)",
  modalPanel: "rgba(0, 0, 0, 0.902)",
  modalPanelBorder: "rgba(255, 255, 255, 0.302)",
  scrim: "rgba(0, 0, 0, 0.502)",
  infoBorder: "rgb(209, 213, 220)",
  infoDivider: "rgb(229, 231, 235)",
  infoMuted: "rgb(106, 114, 130)",
  infoValue: "rgb(16, 24, 40)",
  canvasAxis: "rgb(0, 0, 0)",
  canvasAxisLine: "rgb(100, 100, 100)",
  canvasTickLabel: "rgb(80, 80, 80)",
  canvasTitle: "rgb(60, 60, 60)",
  canvasAngleArc: "rgba(80, 80, 80, 0.784)",
  canvasAngleLabel: "rgb(60, 60, 60)",
  canvasGrid: "rgb(168, 206, 221)",
  canvasPlotBackground: "rgb(250, 250, 250)",
  canvasPlotBorder: "rgb(180, 180, 180)",
  spinner: "rgb(0, 117, 149)"
} as const;

/** 文字サイズ（px） */
export const TEXT_SIZES = {
  modalTitle: 18,
  body: 16,
  button: 16,
  infoLabel: 13,
  infoValue: 20,
  canvasTitle: 16,
  canvasLabel: 14,
  canvasTick: 13
} as const;

/** フォント */
export const FONT_FAMILIES = {
  body: "BIZ UDPGothic",
  infoValue: "ui-monospace, Menlo, Consolas, monospace"
} as const;

/** 文字の太さ */
export const FONT_WEIGHTS = {
  modalTitle: 600,
  body: 400,
  button: 700,
  infoValue: 700
} as const;

/** 角丸の半径（px） */
export const RADII = { sm: 4, lg: 8, xl: 12, full: 9999 } as const;

/** 余白と寸法（px） */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  modalPadding: 30,
  navHeight: 60,
  modalWidth: 350
} as const;
