# 🥣 離乳食プランナー

生後6か月（離乳食初期）の赤ちゃん向けに、家にある食材から7日間の献立を自動生成するWebアプリです。

## 機能

- 食材の自由入力 + カテゴリ別チェックリスト
- 人数対応（分量自動スケール）
- AIによる7日間献立自動生成（OpenAI GPT-4o）
- アレルゲン表示・0歳児安全チェック
- 栄養バランスの可視化（炭水化物・たんぱく質・ビタミン）
- 調理手順のステップ表示
- 生成した献立の保存・履歴確認（Supabase）

## 技術スタック

- **フレームワーク**: Next.js 14（App Router）+ TypeScript
- **スタイリング**: Tailwind CSS + Zen Maru Gothic フォント
- **AI**: OpenAI API（gpt-4o）
- **DB**: Supabase（PostgreSQL）
- **デプロイ**: Vercel

---

## セットアップ手順

### 1. リポジトリをクローンして依存関係をインストール

```bash
git clone <your-repo>
cd baby-food-planner
npm install
```

### 2. Supabase でテーブルを作成

Supabase Dashboard → SQL Editor で `supabase-schema.sql` の内容を実行してください。

### 3. 環境変数を設定

`.env.local.example` をコピーして `.env.local` を作成し、各値を入力してください。

```bash
cp .env.local.example .env.local
```

```env
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### 4. 開発サーバーを起動

```bash
npm run dev
```

`http://localhost:3000` でアクセスできます。

---

## Vercel へのデプロイ

1. GitHub にプッシュ
2. [Vercel](https://vercel.com) でプロジェクトをインポート
3. Environment Variables に以下の3つを設定
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

---

## ディレクトリ構成

```
app/
  page.tsx                  # メイン画面（食材入力→カレンダー→詳細）
  history/page.tsx          # 保存済み献立一覧
  layout.tsx                # ルートレイアウト
  globals.css               # グローバルスタイル
  api/
    generate/route.ts       # OpenAI API呼び出し（サーバー側）
    plans/route.ts          # Supabase CRUD
components/
  IngredientInput.tsx       # 食材入力コンポーネント
  WeekCalendar.tsx          # 7日間カレンダー
  RecipeDetail.tsx          # レシピ詳細
lib/
  supabase.ts               # Supabaseクライアント
  session.ts                # 匿名セッションID管理
types/
  index.ts                  # 共通型定義
supabase-schema.sql         # DBテーブル定義
```

---

## 注意事項

本アプリのレシピはAIが生成したものです。実際の離乳食は必ず医師・栄養士の指導に従ってください。
