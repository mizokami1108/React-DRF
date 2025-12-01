# React + Django REST Framework

AI駆動開発（AI-DLC）とTDD（テスト駆動開発）を組み合わせたフルスタック開発プロジェクトです。

## 技術スタック

### Backend
- **Python 3.11+**
- **Django 5.0** - Webフレームワーク
- **Django REST Framework 3.14** - API構築
- **django-cors-headers** - CORS対応
- **django-debug-toolbar** - デバッグツール
- **django-extensions** - 開発用拡張
- **カスタムユーザーモデル** - メールアドレス認証

### Frontend
- **Node.js 22.12+** 
- **React 18** - UIライブラリ
- **TypeScript 5** - 型安全性
- **Vite 5** - ビルドツール
- **Ant Design** - UIコンポーネントライブラリ
- **React Testing Library** - テストフレームワーク

### 開発手法
- **TDD** - テスト駆動開発
- **EARS記法** - 要件定義
- **AI-DLC** - AI駆動開発

## 前提条件

開発を始める前に以下をインストールしてください：

1. **Python 3.11以上**
   - [python.org](https://www.python.org/downloads/)からダウンロード
   - `python --version` で確認

2. **Node.js 22.12以上**
   - [nodejs.org](https://nodejs.org/)からダウンロード
   - `node --version` で確認

3. **Git**
   - [git-scm.com](https://git-scm.com/)からダウンロード

## Setup

### 1. Backend Setup (Django)

```bash
# プロジェクトルートで実行
cd backend

# 仮想環境が未作成の場合（初回のみ）
python -m venv venv

# 仮想環境を有効化
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# 依存関係をインストール
pip install -r requirements.txt

# データベースマイグレーション
python manage.py migrate

# 管理者ユーザー作成（オプション）
# カスタムユーザーモデルを使用（メールアドレスでログイン）
python manage.py createsuperuser

# 開発サーバー起動
python manage.py runserver
```

### 2. Frontend Setup (React + TypeScript)

```bash
# 新しいターミナルでプロジェクトルートから実行
cd frontend

# 依存関係をインストール
npm install

# 開発サーバー起動
npm run dev
```

### 3. 動作確認

両方のサーバーが起動したら、以下のURLにアクセス：
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- Django Admin: http://localhost:8000/admin

## Development Commands

### Backend (Django)
```bash
# 仮想環境有効化（毎回必要）
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# 開発用コマンド
python manage.py makemigrations    # マイグレーションファイル作成
python manage.py migrate          # データベースマイグレーション
python manage.py runserver        # 開発サーバー起動
python manage.py shell           # Django shell
python manage.py test            # テスト実行
python manage.py collectstatic   # 静的ファイル収集
```

### Frontend (React + TypeScript)
```bash
cd frontend

# 開発用コマンド
npm run dev        # 開発サーバー起動
npm run build      # 本番ビルド
npm run preview    # ビルド結果のプレビュー
npm run lint       # ESLint実行
npm run test       # テスト実行
```

### テスト実行
```bash
# バックエンドテスト
cd backend && python manage.py test

# フロントエンドテスト  
cd frontend && npm run test
```

## AI駆動開発（AI-DLC）

このプロジェクトは、EARS記法とTDD（テスト駆動開発）を組み合わせたAI駆動開発をサポートしています。

### 開発の始め方

1. **AIアシスタントにプロジェクト情報を伝える**
   ```
   CODEX_INSTRUCTIONS.mdを読んで、Django REST Framework + React + TypeScriptプロジェクトの開発アシスタントとして動作してください。
   ```

2. **機能開発を開始**
   ```
   [実装したい機能名]を作りたいです
   ```
   
   例：
   - 「ユーザー認証機能を作りたいです」
   - 「ブログ投稿機能を作りたいです」
   - 「商品管理機能を作りたいです」

### TDD開発フロー

AIアシスタントが以下の順序で開発を支援します：

```
1. 要件定義（EARS記法）
   ↓
2. テストコード作成（Red状態）
   ↓
3. 最小限の実装（Green状態）
   ↓
4. リファクタリング・改善
```

### プロンプトテンプレート

詳細なプロンプトテンプレートは `prompts/` ディレクトリにあります：
- `00_create_requirements.md` - 要件定義
- `01_create_tests_from_requirements.md` - テストファースト
- `02-07` - 段階的実装
- `08_add_testing.md` - リファクタリング

### 使用例

```
開発者: 「ユーザー認証機能を作りたいです」

AI: 「TDD開発フローで進めましょう。
まず要件をEARS記法で整理してから、
テストコードを作成し、段階的に実装します。
ログイン・ログアウト・ユーザー登録の
どの機能から始めますか？」
```