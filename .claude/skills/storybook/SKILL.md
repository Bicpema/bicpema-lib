---
name: storybook
description: "Storybook公式のエージェント向けスキルを使って、storyの追加・変更と変更内容の確認を行うスキルです。使用例: 部品のstoryを書く、部品を変更した影響をstoryで確認する。"
argument-hint: "対象の部品やstory（例: arrow）"
---

# Storybookスキル

## 目的

インストール済みのStorybookが配布する公式の手順を読み込み、storyの作成と確認を行います。手順はバージョンに合わせて変わるため、ここには書き写しません。

## 手順

1. storyを追加・変更する場合は、`npx storybook skills write-stories` を実行して、出力の手順を読みます。
2. 変更内容をstoryで確認する場合は、`npx storybook skills ui-review` を実行して、出力の手順に従います。

## このリポジトリでの注意

公式の手順と次の内容が食い違う場合は、次の内容を優先します。

- storyの置き場所と書き方は、[README.mdの「storyの追加」](../../../README.md#storyの追加)と既存のstoryに合わせます。公式の手順は `title` の省略を指示しますが、このリポジトリでは既存のstoryと同じように `title` を指定します。
- 次の公式スキルは、HTMLのstoryでは使えないため実行しません。
    - `component-docs`：部品の情報がないため、ソースコードとstoryを読みます。
    - `test-stories`：`@storybook/addon-vitest` を導入していません。
    - `setup`：React・Angular・Vue専用です。
