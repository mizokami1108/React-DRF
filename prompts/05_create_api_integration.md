# 04_create_api_integration.md

## プロンプト
```
{endpoint_name} APIとの連携機能を実装してください。

API仕様:
- エンドポイント: {endpoint_url}
- メソッド: {http_method}
- リクエストデータ: {request_data}
- レスポンスデータ: {response_data}

要件:
1. TypeScriptで型定義を作成
2. API呼び出し関数を実装
3. エラーハンドリングを含める
4. ローディング状態の管理
5. 必要に応じてカスタムフックを作成
6. 既存コンポーネントに統合

実行後、APIとの通信が正常に動作することを確認してください。
```

## 使用例
```
User List APIとの連携機能を実装してください。

API仕様:
- エンドポイント: /api/users/
- メソッド: GET
- リクエストデータ: なし
- レスポンスデータ: { id: number, name: string, email: string, created_at: string }[]

要件:
1. TypeScriptで型定義を作成
2. API呼び出し関数を実装
3. エラーハンドリングを含める
4. ローディング状態の管理
5. 必要に応じてカスタムフックを作成
6. 既存コンポーネントに統合

実行後、APIとの通信が正常に動作することを確認してください。
```