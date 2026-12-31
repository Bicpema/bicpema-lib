# bicpema-lib

[Bicpema](https://github.com/Bicpema/bicpema) の共通部品（描画部品・UI部品・物理計算・Viteプラグイン）を管理するリポジトリです。パッケージ名は `@bicpema/lib` で、TypeScriptのソースのまま配布します。

部品の表示を確認するStorybookも本リポジトリで管理します。

公開URL: <https://bicpema.github.io/bicpema-lib/>（正式版のタグ `vX.Y.Z` のpushで更新されます。`main` へのマージやBeta版のタグでは更新されません）

## 利用方法

npmのgit依存として、タグを指定してインストールします。

```bash
npm install github:Bicpema/bicpema-lib#v0.2.0
```

`p5`・`chart.js`・`tailwindcss`・`vite` はpeerDependenciesです。

| import先                    | 内容                                                            |
| --------------------------- | --------------------------------------------------------------- |
| `@bicpema/lib/<path>.js`    | `src/<path>.ts`（例: `@bicpema/lib/components/arrow.js`）       |
| `@bicpema/lib/tailwind.css` | 共通のスタイル                                                  |
| `@bicpema/lib/vite-plugin`  | `<bicpema-*>`タグを展開するViteプラグイン（`uiTagsPlugin`）     |
| `@bicpema/lib/DESIGN.md`    | デザインシステムの定義（`node_modules/@bicpema/lib/DESIGN.md`） |

ナビバーの戻るボタンの遷移先は、プラグインの `resolveBackHref` オプションで指定します（既定はトップページ）。

## 開発

```bash
npm ci
npm run build:tokens     # DESIGN.mdからトークンの定義を生成
npm run lint:design      # DESIGN.mdのlint
npm test
npm run typecheck
npm run lint
npm run format:check
npm run storybook        # http://localhost:6006
npm run build:storybook  # storybook-static/ に静的ビルド
```

利用側のリポジトリで変更中の内容を確認するには、利用側で `npm install ../bicpema-lib --no-save` を実行します。

## Storybookのコマンドで影響を確認する

`npx storybook tools` で、変更の影響を受けるstoryを調べられます。

```bash
npx storybook tools stories changed   # 未コミットの変更が影響するstory
npx storybook tools stories find-by-component --componentPaths '["<部品の絶対パス>"]'   # 指定した部品を使うstory
```

次のコマンドは、`npm run storybook` で開発サーバーを起動してから実行します。

```bash
npx storybook tools stories preview --stories '[{"storyId":"<storyのID>"}]'   # storyのURLを表示する
npx storybook tools review create --help   # 変更の確認用ページを作る
```

`npx storybook tools docs` は、HTMLのstoryに対応していないため使えません。

## 部品の追加

1. `npm run new:component` でひな形（`src/components/<name>.ts` と `test/components/<name>.test.js`）を生成します。
1. 実装とtestを書き、公開する関数・クラス・メソッドにTSDocを付けます。
1. `stories/<name>.stories.js` にstoryを追加します（下記「storyの追加」を参照）。
1. `main` へのマージ後、`package.json` の `version` に合わせたタグ（`vX.Y.Z`）を作成します。
1. 利用側のリポジトリで参照するタグを更新します。

公開名やパスを変更する場合は、利用側（bicpema）の追従も行ってください。

## storyの追加

- storyは `stories/<name>.stories.js` に置きます。部品は利用側と同じく `@bicpema/lib/<path>.js`（例: `@bicpema/lib/components/arrow.js`）からimportします。
- p5を使うstoryは、`stories/p5-decorator.js` の `createP5Story()` で作成します。
- `<bicpema-*>` タグを使うUI部品のstoryは、`stories/<name>.html` を `?bicpema` 付きでimportします（ビルドと同じ処理でタグが展開されます）。
