# CollabBoard - リアルタイム共同作業ツール

チーム向けのリアルタイム付箋ボード。ブレインストーミング、レトロスペクティブ、かんばんボードに最適なデジタルホワイトボードアプリケーション。

## 主な機能

- 🔄 **リアルタイム同期** - Firebase Realtime Databaseによる即座の同期
- 📝 **ドラッグ&ドロップ付箋** - 直感的な操作で付箋を自由に配置
- 🎨 **カラーコーディング** - 6色の付箋カラーで視覚的に整理
- 👥 **プレゼンス機能** - アクティブユーザーをリアルタイム表示
- 📋 **テンプレート** - ブレインストーミング、レトロスペクティブ、かんばん
- 🔍 **ズーム&パン** - 大規模ボードの快適な操作

## セットアップ

### 1. 依存関係のインストール

\`\`\`bash
npm install
\`\`\`

### 2. Firebase設定

1. [Firebase Console](https://console.firebase.google.com/)でプロジェクトを作成
2. Realtime Databaseを有効化
3. プロジェクト設定から構成情報を取得
4. \`.env.local\`ファイルを作成:

\`\`\`bash
cp .env.local.example .env.local
\`\`\`

5. \`.env.local\`に Firebase の設定値を入力

### 3. 開発サーバー起動

\`\`\`bash
npm run dev
\`\`\`

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## Vercelへのデプロイ

### 方法1: Vercel CLI

\`\`\`bash
# Vercel CLIのインストール（初回のみ）
npm i -g vercel

# デプロイ
vercel

# 本番環境へデプロイ
vercel --prod
\`\`\`

### 方法2: GitHubから自動デプロイ

1. GitHubにリポジトリをプッシュ
2. [Vercel](https://vercel.com)にログイン
3. 「New Project」からリポジトリをインポート
4. 環境変数を設定（Firebase設定）
5. 「Deploy」をクリック

### 環境変数の設定

Vercelダッシュボードで以下の環境変数を設定:

- \`NEXT_PUBLIC_FIREBASE_API_KEY\`
- \`NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN\`
- \`NEXT_PUBLIC_FIREBASE_PROJECT_ID\`
- \`NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET\`
- \`NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID\`
- \`NEXT_PUBLIC_FIREBASE_APP_ID\`
- \`NEXT_PUBLIC_FIREBASE_DATABASE_URL\`

## 技術スタック

- **フレームワーク**: Next.js 15 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **データベース**: Firebase Realtime Database
- **状態管理**: Zustand
- **アニメーション**: Framer Motion
- **ドラッグ&ドロップ**: カスタム実装

## プロジェクト構造

\`\`\`
collab-board/
├── app/               # Next.js App Router
├── components/        # Reactコンポーネント
├── hooks/            # カスタムフック
├── lib/              # ユーティリティ、型定義
├── store/            # Zustand状態管理
└── public/           # 静的ファイル
\`\`\`

## ライセンス

MIT
