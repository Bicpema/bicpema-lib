---
name: issue-create
description: "Issue 起票の標準ワークフローを提供するスキルです。テンプレートに沿った本文作成とAssignees・Labels・Milestone・Project などの設定を行います。使用例: 新規 Issue の起票、残作業の Issue 切り出し。"
argument-hint: "起票内容（例: 矢印部品に線の太さの指定を追加）"
---

# Issue 起票スキル

## 目的

[AGENTS.md](../../../AGENTS.md) の「Issueの登録手順」に沿った Issue を、設定漏れなく起票します。

## 前提

- `gh` での操作は本スキルの実行者（Claude Code本体）が行います。
- 本文は日本語で、組織共通の [general-template.md](https://github.com/Bicpema/.github/blob/main/.github/ISSUE_TEMPLATE/general-template.md) の見出し構成に従います。

## 手順

1. 起票内容をテンプレートの各見出しに整理します。
2. `gh issue list --search "<キーワード>" --state all` で重複 Issue がないか確認します。
3. 不明確な仕様（要件・挙動・スコープ・クローズ条件）を洗い出し、`AskUserQuestion` でユーザーに確認します。AI が推測で仕様を決めて本文に書くことはしません。調べて確定できることは先に調べ、質問しません。
4. 整理した本文をユーザーに提示し、承認を得ます。
5. ラベルは `gh label list` で確認して選びます。判断できない場合は `not triaged` とします。
6. 本文を一時ファイルに書き出し、`gh issue create --title ... --body-file ... --assignee @me --label ... --milestone ... --project Bicpema` で起票し、[AGENTS.md の「IssueとPull Requestのメタデータ」](../../../AGENTS.md#issueとpull-requestのメタデータ)の残りの項目（Type・Priority・Effort など）を設定します。
7. `gh issue view <番号> --json assignees,labels,milestone,projectItems,issueType` と Priority・Effort の値を確認し、Issue 番号と URL を報告します。

## 非対象

- Issue の実装作業（`issue-work` を使用します）。
- PR の作成（`pr-create` を使用します）。

## 完了条件

- [ ] 本文が日本語で、テンプレート構成に沿っている
- [ ] 不明点をユーザーに確認し、AI が独断で決めた仕様が含まれていない
- [ ] 起票前に本文をユーザーへ提示し、承認を得ている
- [ ] Assignees・Labels・Milestone・Project・Type・Priority・Effort がすべて設定されている
