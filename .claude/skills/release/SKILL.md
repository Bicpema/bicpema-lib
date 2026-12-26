---
name: release
description: "リリース作業の標準ワークフローを提供するスキルです。前回リリースからの差分確認、バージョン決定、タグ作成・push、GitHub Release の確認までを一貫して実施します。使用例: 正式リリース、Beta版リリース。"
argument-hint: "リリースするバージョン（例: v0.2.0、v0.2.0-Beta1）。省略時は候補を提示します"
---

# リリーススキル

## 目的

タグ push を契機とする GitHub Release の作成を、事前確認から結果確認まで漏れなく実施します。利用側（[Bicpema/bicpema](https://github.com/Bicpema/bicpema)）はタグを指定して `@bicpema/lib` を取り込みます。

## 前提

- GitHub Release は [create-release-note.yml](../../../.github/workflows/create-release-note.yml) が作成します。`vX.Y.Z-BetaN` はプレリリースになります。
- リリースノートは [.github/release.yml](../../../.github/release.yml) のラベル別カテゴリで自動生成されます。
- タグは `package.json` の `version` に合わせ、`origin/main` の最新コミットに付与します。
- タグは利用側が参照するため、push 前に必ずユーザーの承認を得ます。公開済みのタグは付け替えません。

## 手順

1. `git status` で作業ツリーがクリーンであることを確認します。そうでなければ中断し、ユーザーに確認します。
2. `git fetch origin --tags` の後、`git tag --sort=-creatordate | head` と `gh release list --limit 5` で前回リリースを把握します。`gh run list --branch main --limit 5` で `origin/main` の CI が成功していることを確認し、失敗・実行中があれば中断して報告します。
3. 前回の本番タグから `origin/main` までの差分を確認します（タグがなければ全履歴が対象です）。
    - `git log <前回タグ>..origin/main --oneline` で一覧化します。差分がなければリリース不要として終了します。
    - 期間内のマージ済み PR のうち、`release.yml` のカテゴリに対応するラベルが無いものを列挙し、付与の要否をユーザーに確認します。
    - 公開名やパス（`package.json` の `exports`、`<bicpema-*>` タグ）に互換性のない変更があるか確認します。
4. 差分からセマンティックバージョニングに沿ってバージョン候補を提示し、ユーザーに確定してもらいます。
5. `package.json` の `version` が確定したバージョンと異なる場合は、`package.json` と `package-lock.json` を更新する PR を作成し、マージ後に次へ進みます。
6. `git tag -l <タグ名>` で既存タグと重複しないことを確認します。
7. タグ名、付与先コミット（`git rev-parse --short origin/main`）、差分の要約と注意事項を提示し、タグ作成・push の承認を得ます。
8. 承認後、`git tag -a <タグ名> origin/main -m "<タグ名>"` と `git push origin <タグ名>` を実行します。
9. `gh run list --workflow create-release-note.yml --limit 1` で実行を特定し、`gh run watch <run-id> --exit-status` で完了まで監視します。
10. `gh release view <タグ名> --json name,isPrerelease,url,body` でプレリリース判定がタグ名と一致することを確認し、URL とリリースノートの要約を報告します。利用側で参照するタグの更新が必要なことも伝えます。

## 失敗時の対応

- ワークフローが失敗した場合は `gh run view <run-id> --log-failed` の内容を報告し、再実行（`gh run rerun <run-id> --failed`）の要否を確認します。
- 誤ったタグの削除（`gh release delete <タグ名> --cleanup-tag`）は、ユーザーの明示的な指示がある場合のみ行います。

## 非対象

- 利用側のリポジトリの変更。
- リリースに含めるコード変更（通常の PR で行います）。

## 完了条件

- [ ] `origin/main` の CI 成功を確認している
- [ ] 差分・ラベル未付与 PR をユーザーに提示している
- [ ] ユーザーの承認を得て、`package.json` の `version` と一致する注釈付きタグを push している
- [ ] `create-release-note.yml` が成功し、Release のプレリリース判定が正しい
