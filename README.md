# bicpema-lib

[Bicpema](https://github.com/Bicpema/bicpema) の共通部品（描画部品・UI部品・物理計算・Viteプラグイン）を管理するリポジトリです。パッケージ名は `@bicpema/lib` で、TypeScriptのソースのまま配布します。

## 利用方法

npmのgit依存として、タグを指定してインストールします。

```bash
npm install github:Bicpema/bicpema-lib#v0.1.0
```

`p5`・`chart.js`・`tailwindcss`・`vite` はpeerDependenciesです。

| import先                    | 内容                                                                   |
| --------------------------- | ---------------------------------------------------------------------- |
| `@bicpema/lib/<path>.js`    | `src/<path>.ts`（例: `@bicpema/lib/components/arrow.js`）              |
| `@bicpema/lib/tailwind.css` | 共通のスタイル                                                         |
| `@bicpema/lib/vite-plugin`  | `<bicpema-*>`タグを展開するViteプラグイン（`bicpemaComponentsPlugin`） |

ナビバーの戻るボタンの遷移先は、プラグインの `resolveBackHref` オプションで指定します（既定はトップページ）。

## 開発

```bash
npm ci
npm test
npm run typecheck
npm run lint
npm run format:check
```

利用側のリポジトリで変更中の内容を確認するには、利用側で `npm install ../bicpema-lib --no-save` を実行します。

## 部品の追加

1. `npm run new:component` でひな形（`src/components/<name>.ts` と `test/components/<name>.test.js`）を生成します。
1. 実装とtestを書き、公開する関数・クラス・メソッドにTSDocを付けます。
1. `main` へのマージ後、`package.json` の `version` に合わせたタグ（`vX.Y.Z`）を作成します。
1. 利用側のリポジトリで参照するタグを更新します。storyは [bicpema-components](https://github.com/Bicpema/bicpema-components) に追加します。

公開名やパスを変更する場合は、利用側（bicpema・bicpema-components）の追従も行ってください。
