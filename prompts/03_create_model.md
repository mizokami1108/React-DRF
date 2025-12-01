# 02_create_model.md

## プロンプト
```
{app_name}アプリで{model_name}モデルを作成してください。

フィールド仕様:
{field_specifications}

要件:
1. models.pyにモデル定義を追加
2. serializers.pyにシリアライザーを作成
3. views.pyにViewSetを作成
4. urls.pyにルーティングを追加
5. マイグレーションファイルを作成・適用
6. 必要に応じてadmin.pyに登録

実行後、APIエンドポイントが正常に動作することを確認してください。
```

## 使用例
```
usersアプリでUserProfileモデルを作成してください。

フィールド仕様:
- user: OneToOneField to User
- bio: TextField (blank=True)
- avatar: ImageField (upload_to='avatars/', blank=True)
- created_at: DateTimeField (auto_now_add=True)
- updated_at: DateTimeField (auto_now=True)

要件:
1. models.pyにモデル定義を追加
2. serializers.pyにシリアライザーを作成
3. views.pyにViewSetを作成
4. urls.pyにルーティングを追加
5. マイグレーションファイルを作成・適用
6. 必要に応じてadmin.pyに登録

実行後、APIエンドポイントが正常に動作することを確認してください。
```