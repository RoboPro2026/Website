# Webサイト引き継ぎ資料

> **対象リポジトリ:** `Website`  
> **作成日:** 2026-05-02  
> **対象者:** Webサイトの運用・開発を引き継ぐメンバー

---

## :globe_with_meridians: プロジェクト概要

長岡技術科学大学ロボコンプロジェクトの**公式Webサイト**。  
活動紹介・ニュース・スポンサー情報・採用情報を掲載している。

**目標:** NHK学生ロボコンおよびABUロボコンへの参加活動を広く発信すること。

---

## :file_folder: リポジトリ構成

```
Website/
├── frontend/   # Next.js フロントエンド（メインの作業場所）
└── backend/    # Strapi CMS バックエンド（現在はほぼ未使用）
```

> :warning: **注意:** ニュース機能は現在 **Contentful** で管理しており、Strapiバックエンドはほぼ使われていない。

---

## :computer: 技術スタック

### フロントエンド（`frontend/`）

| 項目 | 内容 |
|------|------|
| フレームワーク | Next.js 15（App Router） |
| 言語 | TypeScript 5 |
| UIライブラリ | React 19 |
| スタイリング | Tailwind CSS 4 |
| CMS（ニュース） | Contentful |
| 出力方式 | Static Export（`next build` → `out/` ディレクトリ） |

### バックエンド（`backend/`）

| 項目 | 内容 |
|------|------|
| フレームワーク | Strapi 5 |
| DB | SQLite（`backend/.tmp/data.db`） |
| ポート | 1337 |

> :information_source: バックエンドは現在実質的に使用されていない。ニュースは Contentful に移行済み。

---

## :wrench: 環境構築手順

### 前提条件

- Node.js（18以上推奨）
- npm

### フロントエンド起動

```bash
cd frontend
npm install
npm run dev   # http://localhost:3000
```

### ビルド・静的出力

```bash
cd frontend
npm run build
# out/ ディレクトリに静的ファイルが生成される
```

### バックエンド起動（必要な場合のみ）

```bash
cd backend
npm install
npm run develop   # http://localhost:1337
```

---

## :key: 環境変数

`frontend/.env.local` に以下を設定する。

```env
# Contentful（ニュース記事の取得に必要）
NEXT_PUBLIC_CONTENTFUL_SPACE_ID=xxxxxxxxxxxxxxxx
NEXT_PUBLIC_CONTENTFUL_ACCESS_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Strapiバックエンド（未使用の場合は不要）
NEXT_PUBLIC_STRAPI_API_URL=http://localhost:1337

# NEXT_PUBLIC_BASE_PATH は next.config.ts から設定されるため、ここでの指定は不要
```

> :warning: **`.env.local` はGitにコミットしないこと**（`.gitignore` 対象）。  
> Contentfulのトークンは既存メンバーから受け取ること。

---

## :rocket: デプロイ

サイトは `next build` で静的ファイルを生成し、サーバーに配置する。

| デプロイ先 | basePath | URL例 |
|------------|----------|-------|
| GitHub Pages | `/Website` | `https://[org].github.io/Website/` |
| 大学サーバー | `/~robocon` | `https://mcweb.nagaokaut.ac.jp/~robocon/` |
| ローカル | （なし） | `http://localhost:3000/` |

公開先は `frontend/next.config.ts` の `isNagaokaUT` と環境変数 `GITHUB_PAGES` で切り替える。大学サーバー向けは `isNagaokaUT = true` にする。

大学サーバーへのビルド・rsync転送・公開確認の手順は、[大学サーバーへのデプロイ手順](DEPLOYMENT.md)を参照。

---

## :page_facing_up: ページ一覧

| ルート | ファイル | 説明 |
|--------|----------|------|
| `/` | `src/app/page.tsx` | トップページ（ヒーロー・班紹介・年間スケジュール・ニュース・スポンサー） |
| `/about` | `src/app/about/page.tsx` | 団体概要・大会実績（2001年〜） |
| `/activities` | `src/app/activities/page.tsx` | 活動内容紹介 |
| `/news` | `src/app/news/page.tsx` | ニュース一覧・記事詳細（Contentful連携） |
| `/recruit` | `src/app/recruit/page.tsx` | 新入生向け採用ページ（班紹介・FAQ・入部の流れ） |
| `/sponsorship` | `src/app/sponsorship/page.tsx` | スポンサー・ご支援のお願い |
| `/contact` | `src/app/contact/page.tsx` | お問い合わせ（メール: robopro.nut@gmail.com） |

---

## :newspaper: ニュース管理（Contentful）

ニュース記事は **Contentful** で管理している。

### コンテンツタイプ: `clubNews`

| フィールド | 型 | 説明 |
|------------|----|------|
| `title` | Text | 記事タイトル |
| `context` | Text | 本文（Markdown） |
| `content` | Rich Text | 本文（リッチテキスト、優先される） |
| `date` | Date | 公開日 |
| `image` | Asset | サムネイル画像 |

- タグはContentfulのタグ機能（Taxonomy）で管理する
- 記事の追加・編集はContentfulの管理画面から行う
- 記事詳細はURLハッシュ（`/news#id=エントリID`）で表示する仕組みになっている

### Contentfulにログインするには

既存メンバーから Space ID とアクセストークンを受け取り、`.env.local` に設定する。

---

## :busts_in_silhouette: スポンサー・サポーター管理

スポンサーロゴは **コードで直接管理**している（CMSではない）。

### 管理ファイル

`frontend/src/lib/sponsors.ts`

### スポンサーの追加・非表示方法

```ts
export const supporters: Supporter[] = [
  {
    name: 'company',               // 識別子（小文字英字）
    src: '/assets/sponser/company.png',  // ロゴ画像パス
    alt: 'Company Name',           // 代替テキスト
    width: 150,                    // 表示幅（px）
    height: 50,                    // 表示高さ（px）
    active: true,                  // false にすると非表示
  },
  // ...
];
```

- ロゴ画像は `frontend/public/assets/sponser/` に配置する
- フォーマットは WebP を推奨（PNG も可）
- `active: false` にするだけで非表示にできる（削除不要）

---

## :package: 主要コンポーネント

| ファイル | 役割 |
|----------|------|
| `src/components/layout/Header.tsx` | ナビゲーションヘッダー（スクロールで背景色変化・モバイル対応） |
| `src/components/layout/Footer.tsx` | フッター |
| `src/components/sections/NewsSection.tsx` | トップページに表示する最新ニュース3件 |
| `src/components/sections/SnsSection.tsx` | SNSリンクセクション |
| `src/components/LoadingScreen.tsx` | 初回訪問時のローディング画面 |
| `src/lib/api.ts` | Strapi / Contentful へのAPIアクセス共通関数 |
| `src/lib/contentful.ts` | Contentfulクライアントの初期化 |
| `src/lib/sponsors.ts` | スポンサーデータ |
| `src/types/cms.ts` | Strapi・Contentfulのレスポンス型定義 |

---

## :link: 外部サービス・連絡先

| サービス | 用途 |
|----------|------|
| Contentful | ニュース記事の管理・配信 |
| Discord (`discord.gg/ad9K7Sx985`) | 新入生・メンバー間の連絡 |
| `robopro.nut@gmail.com` | 外部からのお問い合わせ受け口 |

---

## :memo: 現在の未完了事項・注意点

- [ ] `frontend/src/lib/mock-data.ts` が存在するが現在は使用されていない（削除候補）
- [ ] `frontend/src/types/cms.ts` にStrapiの型定義が残っているが、Strapi自体はほぼ未使用
- [ ] 画像のWebP移行が途中（`sponser/` ディレクトリにPNG・WebPが混在）
- [ ] `backend/` はStrapi 5だが、実際のコンテンツ配信にはほぼ使われていない
- [ ] `frontend/src/app/news/page.tsx` に `console.log` が残っている（本番前に削除推奨）

---

## :question: よくある作業

<details>
<summary>スポンサーロゴを追加したい</summary>

1. ロゴ画像（WebP推奨）を `frontend/public/assets/sponser/` に配置
2. `frontend/src/lib/sponsors.ts` の `supporters` 配列にエントリを追加
3. `active: true` に設定して保存
4. ビルド・デプロイ

</details>

<details>
<summary>ニュース記事を投稿したい</summary>

1. Contentfulの管理画面にログイン
2. コンテンツタイプ `clubNews` で新規エントリを作成
3. `title` / `date` / `image` / `content`（または `context`）を入力
4. タグを設定（任意）
5. 公開（Publish）する
6. サイトに即時反映される（静的生成ではなくクライアントサイド取得のため再ビルド不要）

</details>

<details>
<summary>新しいページを追加したい</summary>

1. `frontend/src/app/[ページ名]/page.tsx` を作成
2. 必要であれば `frontend/src/components/layout/Header.tsx` の `navLinks` 配列にリンクを追加
3. `basePath` を使った画像参照に注意（`basePath + '/assets/...'` の形式）

</details>

<details>
<summary>デプロイ手順（GitHub Pages）</summary>

```bash
cd frontend
# 事前に next.config.ts の isNagaokaUT を false にする
GITHUB_PAGES=true npm run build
# out/ ディレクトリを gh-pages ブランチなどに配置
```

</details>
