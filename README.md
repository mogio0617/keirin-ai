# 🚴 競輪AI予想サイト

AIが競輪の展開・ライン・オッズを総合分析し、**期待値を重視した三連単買い目（12点以内）** を提案するWebアプリです。

---

## ✨ 機能

| 機能 | 説明 |
|------|------|
| 🔍 レース名入力 | `取手11R` `青森9R` `小松島5R` など自由入力 |
| 📋 出走表表示 | 選手名・競走得点・脚質・S率・B率・逃捲差マーク・直近成績 |
| 🔗 並び予想 | ライン構成・地区ごとの並びをビジュアル表示 |
| 🤖 AI展開予想 | 先行・捲り・番手・決着予想をAIが分析 |
| 🏆 AI印 | ◎○▲△☆の5印 + 根拠コメント |
| 💴 買い目提案 | 本線6点・対抗4点・穴2点（合計12点以内） |
| ⚠️ 危険な人気 | 飛びそうな本命馬を警告 |
| 💎 期待値穴 | オッズ妙味のある穴組み合わせを提示 |

---

## 🛠 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイル**: TailwindCSS（ダークモード対応・スマホ最適化）
- **AI**: Claude API (`claude-sonnet-4-6`)
- **デプロイ**: Vercel

---

## 🚀 セットアップ

### 1. リポジトリのクローン

```bash
git clone https://github.com/yourname/keirin-ai.git
cd keirin-ai
```

### 2. 依存パッケージのインストール

```bash
npm install
```

### 3. 環境変数の設定

```bash
cp .env.local.example .env.local
```

`.env.local` を編集してAPIキーを設定:

```env
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> APIキーは [Anthropic Console](https://console.anthropic.com/) で取得できます。

### 4. 開発サーバー起動

```bash
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

---

## ☁️ Vercelデプロイ

### 方法1: Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

### 方法2: GitHub連携（推奨）

1. GitHubにpush
2. [vercel.com](https://vercel.com) でリポジトリを連携
3. Environment Variables に `ANTHROPIC_API_KEY` を設定
4. デプロイ実行

### 環境変数（Vercelダッシュボード）

| 変数名 | 値 | 必須 |
|--------|-----|------|
| `ANTHROPIC_API_KEY` | `sk-ant-...` | ✅ |

---

## 📁 ディレクトリ構成

```
keirin-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── predict/
│   │   │       └── route.ts      # AI予想APIエンドポイント
│   │   ├── globals.css           # グローバルスタイル
│   │   ├── layout.tsx            # ルートレイアウト
│   │   └── page.tsx              # メインページ
│   ├── components/
│   │   ├── RaceInputForm.tsx     # レース名入力フォーム
│   │   ├── RaceInfoCard.tsx      # 出走表・並び予想カード
│   │   ├── PredictionCard.tsx    # AI予想結果カード
│   │   └── LoadingSpinner.tsx    # ローディング表示
│   ├── lib/
│   │   ├── aiPredict.ts          # Claude API呼び出し
│   │   └── mockRaceData.ts       # レースデータ生成（モック）
│   └── types/
│       └── keirin.ts             # TypeScript型定義
├── .env.local.example            # 環境変数テンプレート
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## ⚙️ カスタマイズ

### AIプロンプトの調整

`src/lib/aiPredict.ts` の `SYSTEM_PROMPT` を編集することで、予想スタイルを変更できます。

### 競輪場の追加

`src/lib/mockRaceData.ts` の `VENUES` オブジェクトに会場を追加:

```typescript
新会場名: { grade: "GI", distance: 400, fullName: "新会場競輪場" },
```

### 実データ連携（上級者向け）

現在はモックデータを使用しています。実際のデータを取得するには:

1. `src/lib/mockRaceData.ts` を実データ取得関数に置き換える
2. KドリームスAPIやスクレイピング実装を追加
3. `src/app/api/predict/route.ts` の `generateMockRaceData` 呼び出しを変更

---

## ⚠️ 免責事項

- 本ツールの予想は**的中を保証するものではありません**
- 車券の購入は**自己責任**でお願いします
- 競輪は**20歳以上**の方のみ参加できます
- ギャンブルには依存性があります。適切な範囲でお楽しみください

---

## 📄 ライセンス

MIT License
