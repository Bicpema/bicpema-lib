---
version: alpha
name: Bicpema
description: 物理シミュレーション教材Bicpemaの共通部品のデザインシステム
colors:
    primary: "oklch(52% 0.105 223.128)" # cyan-700
    primary-hover: "oklch(45% 0.085 224.283)" # cyan-800
    on-primary: "#ffffff"
    danger: "oklch(50.5% 0.213 27.518)" # red-700
    danger-hover: "oklch(44.4% 0.177 26.899)" # red-800
    spinner: "{colors.primary}"
    surface: "#ffffff"
    on-surface: "oklch(20.5% 0 0)" # neutral-900
    surface-inverse: "oklch(20.5% 0 0)" # neutral-900
    on-surface-inverse: "#ffffff"
    on-surface-inverse-muted: "oklch(87% 0 0)" # neutral-300
    surface-inverse-hover: "oklch(37.1% 0 0)" # neutral-700
    surface-hover: "oklch(97% 0 0)" # neutral-100
    border: "oklch(92.2% 0 0)" # neutral-200
    border-input: "oklch(87% 0 0)" # neutral-300
    border-outline: "oklch(70.8% 0 0)" # neutral-400
    border-inverse: "oklch(37.1% 0 0)" # neutral-700
    spinner-track: "oklch(43.9% 0 0)" # neutral-600
    icon-muted: "oklch(55.6% 0 0)" # neutral-500
    icon-muted-hover: "oklch(37.1% 0 0)" # neutral-700
    button-neutral: "oklch(43.9% 0 0)" # neutral-600
    button-neutral-hover: "oklch(55.6% 0 0)" # neutral-500
    modal-panel: "rgba(0, 0, 0, 0.9)"
    modal-panel-border: "rgba(255, 255, 255, 0.3)"
    scrim: "rgba(0, 0, 0, 0.5)"
    info:
        border: "oklch(87.2% 0.01 258.338)" # gray-300
        divider: "oklch(92.8% 0.006 264.531)" # gray-200
        muted: "oklch(55.1% 0.027 264.364)" # gray-500
        value: "oklch(21% 0.034 264.665)" # gray-900
    canvas:
        axis: "rgb(0, 0, 0)"
        axis-line: "rgb(100, 100, 100)"
        tick-label: "rgb(80, 80, 80)"
        title: "rgb(60, 60, 60)"
        angle-arc: "rgba(80, 80, 80, 0.784)"
        angle-label: "rgb(60, 60, 60)"
        grid: "rgb(168, 206, 221)"
        plot-background: "rgb(250, 250, 250)"
        plot-border: "rgb(180, 180, 180)"
typography:
    modal-title:
        fontSize: 18px
        fontWeight: 600
    body:
        fontFamily: "BIZ UDPGothic"
        fontSize: 16px
        fontWeight: 400
    button:
        fontSize: 16px
        fontWeight: 700
    info-label:
        fontSize: 13px
    info-value:
        fontFamily: "ui-monospace, Menlo, Consolas, monospace"
        fontSize: 20px
        fontWeight: 700
    canvas-title:
        fontSize: 16px
    canvas-label:
        fontSize: 14px
    canvas-tick:
        fontSize: 13px
rounded:
    sm: 4px
    lg: 8px
    xl: 12px
    full: 9999px
spacing:
    xs: 4px
    sm: 8px
    md: 12px
    lg: 16px
    xl: 20px
    modal-padding: 30px
    nav-height: 60px
    modal-width: 350px
motion:
    hover:
        duration: 200ms
        timingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
    spin:
        duration: 1000ms
        timingFunction: linear
components:
    button-settings:
        backgroundColor: "{colors.primary}"
        textColor: "{colors.on-primary}"
        typography: "{typography.button}"
        rounded: "{rounded.lg}"
    button-settings-hover:
        backgroundColor: "{colors.primary-hover}"
        textColor: "{colors.on-primary}"
    button-close-solid:
        backgroundColor: "{colors.button-neutral}"
        textColor: "{colors.on-primary}"
        rounded: "{rounded.sm}"
    button-close-solid-hover:
        backgroundColor: "{colors.button-neutral-hover}"
        textColor: "{colors.on-primary}"
    button-close-outline:
        backgroundColor: "{colors.surface}"
        textColor: "{colors.on-surface}"
        rounded: "{rounded.sm}"
    button-close-outline-hover:
        backgroundColor: "{colors.surface-hover}"
        textColor: "{colors.on-surface}"
    button-primary:
        backgroundColor: "{colors.primary}"
        textColor: "{colors.on-primary}"
        rounded: "{rounded.sm}"
    button-primary-hover:
        backgroundColor: "{colors.primary-hover}"
        textColor: "{colors.on-primary}"
    button-neutral:
        backgroundColor: "{colors.button-neutral}"
        textColor: "{colors.on-primary}"
        rounded: "{rounded.sm}"
    button-neutral-hover:
        backgroundColor: "{colors.button-neutral-hover}"
        textColor: "{colors.on-primary}"
    button-danger:
        backgroundColor: "{colors.danger}"
        textColor: "{colors.on-primary}"
        rounded: "{rounded.sm}"
    button-danger-hover:
        backgroundColor: "{colors.danger-hover}"
        textColor: "{colors.on-primary}"
    input-group-text:
        backgroundColor: "{colors.surface-hover}"
        textColor: "{colors.on-surface}"
        rounded: "{rounded.sm}"
    nav-bar:
        backgroundColor: "{colors.surface-inverse}"
        textColor: "{colors.on-surface-inverse}"
        height: "{spacing.nav-height}"
    modal-light:
        backgroundColor: "{colors.surface}"
        textColor: "{colors.on-surface}"
        rounded: "{rounded.sm}"
        padding: "{spacing.lg}"
    modal-dark:
        backgroundColor: "{colors.modal-panel}"
        textColor: "{colors.on-surface-inverse}"
        rounded: "{rounded.xl}"
        padding: "{spacing.modal-padding}"
        width: "{spacing.modal-width}"
    form-control:
        backgroundColor: "{colors.surface}"
        textColor: "{colors.on-surface}"
        rounded: "{rounded.sm}"
    info-panel:
        backgroundColor: "{colors.surface}"
        textColor: "{colors.info.value}"
        rounded: "{rounded.xl}"
    info-panel-label:
        backgroundColor: "{colors.surface}"
        textColor: "{colors.info.muted}"
        typography: "{typography.info-label}"
---

# Bicpema

## Overview

Bicpemaは物理を学ぶためのシミュレーション教材です。画面の主役はシミュレーションであり、UIはその操作と読み取りを助けます。

- 上記のYAMLを、デザインの値の定義元とします。
- このファイルは`@bicpema/lib/DESIGN.md`として利用側にも配布します。値の追加・変更はbicpema-libリポジトリで行います。
- 部品はHTMLのUI（`<bicpema-*>`タグと共通CSSクラス）と、p5のcanvasに描く部品の2種類です。
- 値を変えるときは、このファイルを編集して`npm run build:tokens`を実行し、生成された`src/css/tokens.css`と`src/tokens/design-tokens.ts`もコミットします。
- CSSではトークン名に`bicpema-`を付けて参照します（例: `bg-bicpema-primary`）。色と文字サイズで同じ名前のトークン（`info-value`）は、`text-(color:--color-bicpema-info-value)`、`text-(length:--text-bicpema-info-value)`のように型と変数で指定します。TypeScriptでは生成された定数を参照します。
- 影とモーションは生成の対象外です。実装に直接書いているため、値を変えるときはこのファイルと実装の両方を更新してください。

## Colors

- `primary`（cyan系）は主要な操作とキーボードフォーカスの表示に使います。
- ボタンは、主要な操作（開始・一時停止など）に`primary`、補助の操作（リセットなど）に`button-neutral`、削除に`danger`を使います。
- `spinner`はローディング表示の色で、`primary`を参照します。
- 文字と背景の組み合わせは、WCAG AAのコントラスト比（4.5:1）以上にします。
- `surface`は白背景のUI、`surface-inverse`はナビバーとローディング画面に使います。
- `info.*`は情報パネル専用です。
- `canvas.*`はp5の描画部品で色を省略したときの既定値です。
- 物理量（力・速度など）ごとの色は、まだ定めていません。

## Typography

- PCやOSによる表示の違いを減らすため、画面とcanvasのフォントは`body`のBIZ UDPゴシックに統一します。`@fontsource/biz-udpgothic`（OFL-1.1）を同梱し、外部からは配信しません。太さは400と700です。
- DOMは`tailwind.css`、p5のcanvasは`BicpemaCanvasController`、Chart.jsは`applyChartFont()`で指定します。`p.createGraphics()`で作るレイヤーは引き継がないため、`p.textFont(FONT_FAMILIES.body)`を指定します。
- 情報パネルの数値は等幅の太字で右揃えにし、値が変わっても桁がぶれないようにします。
- `canvas-*`はp5の描画部品の既定の文字サイズです。
- 画面幅576px以下と400px以下では、設定ボタンの文字を14px、12pxに縮小します。

## Charts

- グラフは `ChartLine`（Chart.js）で描画します。
- 色・フォント・文字サイズ・線の太さ・グリッドは、Chart.jsの標準を使います。個別の指定は、物理量の区別や暗い背景など、必要な場合に限ります。
- 点の半径は、データ点が多いグラフでも線がつぶれないように2pxを既定にします。
- 軸の矢印などの独自の装飾は付けません。

## Layout

- ナビバーは画面上部に固定し、高さは`nav-height`です。
- 設定ボタンは右上（画面端から20px、576px以下では10px）に置きます。
- ブレークポイントは576pxと400pxです。
- 重なり順（`z-index`）は次のとおりです。

| 対象                               | z-index |
| ---------------------------------- | ------- |
| ナビバー                           | 50      |
| 設定ボタン                         | 1000    |
| 設定モーダルの外枠                 | 1100    |
| ローディング画面、暗色モーダル本体 | 2000    |

## Elevation & Depth

影は、シミュレーションの上に重ねる要素を区別するために使います。

| 対象                 | 影                                             |
| -------------------- | ---------------------------------------------- |
| 情報パネル           | `0 2px 8px rgba(0,0,0,0.18)`                   |
| 設定ボタン           | `0 4px 6px rgba(0,0,0,0.3)`                    |
| 設定ボタン（hover）  | `0 6px 8px rgba(0,0,0,0.4)`、2px上に移動       |
| 設定ボタン（active） | `0 2px 4px rgba(0,0,0,0.3)`、移動なし          |
| 暗色モーダル         | `0 8px 32px rgba(0,0,0,0.5)`、背景のぼかし15px |

## Shapes

- 入力欄、閉じるボタン、白背景モーダルは`sm`です。
- 設定ボタンとグラフ枠は`lg`です。
- 情報パネルと暗色モーダルは`xl`です。
- ローディングスピナーは`full`です。

## Motion & Micro-interaction

- 設定ボタンのhoverは`hover`で、位置と影を変化させます。
- ローディングスピナーは`spin`で回転し続けます。

## Focus

- リンク、ボタン、入力欄などのキーボードフォーカスは、`primary`の2pxの枠線を要素の2px外側に表示します。
- 枠線は`tailwind.css`の共通スタイルで指定します。部品側で`outline-none`などを使って消さないでください。

## Voice & Content Strategy

- 画面の文言は日本語で書きます。
- ボタンの文言は「設定」「閉じる」のように、操作を短く表します。
- 物理量は「速度 v」のように名前と記号を併記し、単位を添えます。

## Components

| 部品                 | 実装                                      | 使い分け                                     |
| -------------------- | ----------------------------------------- | -------------------------------------------- |
| ナビバー             | `<bicpema-nav-bar>`                       | 各ページの上部                               |
| 設定ボタン           | `<bicpema-settings-button>`               | 設定モーダルを開く                           |
| 設定モーダル（明色） | `<bicpema-settings-modal>`                | 既定。背景を暗くして設定に集中させる         |
| 設定モーダル（暗色） | `<bicpema-settings-modal variant="dark">` | 設定を変えながらシミュレーションを見る       |
| 入力欄               | `.form-control`、`.form-label`            | 設定モーダル内の入力                         |
| 再生操作ボタン       | `<bicpema-play-controls>`                 | 画面左下の開始・一時停止・リセット           |
| 汎用ボタン           | `.btn-primary`など                        | 塗りと枠線（`.btn-outline-*`）の2種類        |
| スライダー           | `.form-range`                             | 値を連続的に変える入力                       |
| 選択                 | `.form-check`                             | チェックボックスとラジオボタン               |
| 見出し付き入力欄     | `.input-group`、`.input-group-text`       | 入力欄の前後に見出しや単位を付ける           |
| 情報パネル           | `drawInfoPanel()`、`.info-panel`          | 数値の表示。canvas内は前者、DOMは後者        |
| アイコン             | `<bicpema-icon>`（Bootstrap Icons）       | アイコンのみのボタンには`aria-label`を付ける |
| ボタンのアイコン     | `iconLabelHtml()`                         | 実行時にボタンの文言を書き換える             |

canvasに描く部品の一覧と見た目は、Storybookを参照してください。

## Do's and Don'ts

- Do: 値を追加・変更するときは、このファイルのYAMLに定義します。
- Do: 既存の部品と共通CSSクラスを優先して使います。
- Do: p5の描画部品は`push()`と`pop()`で描画状態を閉じます。
- Do: 色と文字サイズは、呼び出し側が上書きできるようにします。
- Don't: このファイルにない色や影を、部品に直接書き足さないでください。
- Don't: 色の違いだけで情報を区別しないでください。
