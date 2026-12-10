# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

長岡技術科学大学ロボコンプロジェクトの公式Webサイト。作業場所は `frontend/` のみ（旧 `backend/`（Strapi）は 2026-07 に削除済み。HANDOVER.md の backend に関する記述は古い）。

## コマンド

すべて `frontend/` ディレクトリで実行する。

```bash
npm run dev      # 開発サーバー（Turbopack、http://localhost:3000）
npm run build    # 静的出力（out/ ディレクトリに生成）
npm run lint     # ESLint
npx tsc --noEmit # 型チェック
```

テストは存在しない。

**重要:** `next.config.ts` で `eslint.ignoreDuringBuilds` と `typescript.ignoreBuildErrors` が有効のため、**ビルドが通っても型エラー・lint エラーは検出されない**。変更後は lint と型チェックを明示的に実行すること。

## アーキテクチャ

### 静的エクスポート + basePath 切り替え

`output: "export"` による完全静的サイト。サーバー機能（API Routes、SSR、画像最適化）は使えない。

デプロイ先ごとに basePath が異なり、**`next.config.ts` 内の手動フラグで切り替える**：

| デプロイ先 | basePath | 切り替え方法 |
|-----------|----------|-------------|
| 大学サーバー | `/~robocon` | `isNagaokaUT = true`（現在の設定） |
| GitHub Pages | `/Website` | `isNagaokaUT = false` + 環境変数 `GITHUB_PAGES=true` |
| ローカル | なし | `isNagaokaUT = false` |

このため `public/` 配下の画像参照は必ず `basePath + '/assets/...'` の形式で書く。各ページで `const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''` を取得するのが既存パターン（`next.config.ts` の `env` で注入される）。

### ニュース = Contentful（クライアントサイド取得）

- コンテンツタイプ `clubNews`（title / date / image / content(Rich Text) / context(Markdown)。content 優先）
- 取得は `src/lib/api.ts` の `fetchContentful()` / `fetchAllTags()` 経由。クライアントは `src/lib/contentful.ts` で初期化
- 認証情報がない場合はクライアントが `null` になり空結果を返す（ビルドは失敗しない）
- 記事詳細は静的エクスポートで動的ルートが使えないため、URL ハッシュ方式（`/news#id=エントリID`）
- クライアントサイド取得なので記事の追加・更新に再ビルドは不要

環境変数（`frontend/.env.local`、Git 管理外）：

```env
NEXT_PUBLIC_CONTENTFUL_SPACE_ID=...
NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN=...
```

### スポンサー = コード直接管理

`src/lib/sponsors.ts` の `supporters` 配列で管理（CMS ではない）。`active: false` で非表示（エントリは削除しない）。ロゴ画像は `frontend/public/assets/sponser/` に配置（ディレクトリ名は `sponser` — 既存のスペルをそのまま使うこと）。WebP 推奨、PNG から移行中。

### その他の構造

- ページは `src/app/*/page.tsx`（App Router）。ナビゲーションリンクは `src/components/layout/Header.tsx` の `navLinks` 配列
- `src/types/cms.ts` の Strapi 型定義と `src/lib/api.ts` の `fetchAPI()`（Strapi 用）、`src/lib/mock-data.ts` は backend 削除後の残骸。新規コードから参照しないこと

## 関連ドキュメント

- `HANDOVER.md` — 引き継ぎ資料。Contentful の運用手順・環境構築・デプロイ手順の詳細（backend 関連の記述のみ古い）
