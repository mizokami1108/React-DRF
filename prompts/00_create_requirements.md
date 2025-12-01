# 00_create_requirements.md

## プロンプト
```
{feature_name}の機能要件をEARS記法で作成してください。

機能概要:
{feature_overview}

ステークホルダー:
{stakeholders}

要件:
1. EARS記法（Event, Action, Response, State）を使用
2. 機能要件と非機能要件を分けて記述
3. テスタブルな条件を含める
4. 受け入れ基準を明確にする
5. 優先度を設定

EARS記法テンプレート:
- **Event**: WHEN <trigger> OCCURS
- **Action**: The system SHALL <action>
- **Response**: IF <condition> THEN the system SHALL <response>
- **State**: WHILE <state> the system SHALL <behavior>

出力形式:
- 機能要件一覧（EARS記法）
- 非機能要件
- 受け入れ基準
- 優先度（High/Medium/Low）
- テストシナリオ案

実行後、要件の妥当性と実装可能性を確認してください。
```

## 使用例
```
ユーザー認証システムの機能要件をEARS記法で作成してください。

機能概要:
ユーザーがシステムにログイン・ログアウトできる機能。
メールアドレスとパスワードによる認証を行い、
ログイン状態を管理する。

ステークホルダー:
- エンドユーザー
- システム管理者
- 開発チーム

要件:
1. EARS記法（Event, Action, Response, State）を使用
2. 機能要件と非機能要件を分けて記述
3. テスタブルな条件を明確にする
4. 受け入れ基準を明確にする
5. 優先度を設定

EARS記法テンプレート:
- **Event**: WHEN <trigger> OCCURS
- **Action**: The system SHALL <action>
- **Response**: IF <condition> THEN the system SHALL <response>
- **State**: WHILE <state> the system SHALL <behavior>

出力形式:
- 機能要件一覧（EARS記法）
- 非機能要件
- 受け入れ基準
- 優先度（High/Medium/Low）
- テストシナリオ案

実行後、要件の妥当性と実装可能性を確認してください。
```