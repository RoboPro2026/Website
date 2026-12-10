# 大学サーバーへのデプロイ

Next.jsで生成した静的ファイルを、rsyncで大学サーバーへアップロードする手順です。

| 項目 | 値 |
|------|-----|
| ホスト | `mcweb.nagaokaut.ac.jp` |
| ユーザー | `robocon` |
| 配置先 | `~/Html/` |
| basePath | `/~robocon` |
| 公開URL | https://mcweb.nagaokaut.ac.jp/~robocon/ |

## 1. 設定確認

`frontend/next.config.ts` が大学サーバー用になっていることを確認します。

```ts
const isNagaokaUT = true;
```

この設定で、`basePath` は `/~robocon` になります。
ニュースの取得に必要なContentfulの環境変数は、`frontend/.env.local` に設定します（[引き継ぎ資料](HANDOVER.md)参照）。

## 2. ビルド

```bash
cd /Users/hamuchan214/Documents/GitHub/Website/frontend
npm run build
```

`out/` に静的ファイルが生成されます。ビルドが成功してから、アップロードへ進んでください。

## 3. アップロード

以下のコマンドは、`frontend/` ディレクトリで実行します。

まず、送信・削除の対象を確認します。このコマンドではサーバー上のファイルは変更されません。

```bash
rsync -avzn --delete out/ robocon@mcweb.nagaokaut.ac.jp:~/Html/
```

確認後、本番アップロードを実行します。

```bash
rsync -avz --delete out/ robocon@mcweb.nagaokaut.ac.jp:~/Html/
```

`--delete` は、配置先の `~/Html/` にあるファイルのうち、ローカルの `out/` にないものを削除します。

## 4. 公開サイトの確認

https://mcweb.nagaokaut.ac.jp/~robocon/ を開き、変更内容、画像、ページ遷移を確認します。

## ワンライナー

設定と転送対象を確認済みの場合は、ビルドとアップロードを続けて実行できます。ビルドに失敗すると、アップロードは実行されません。

```bash
cd /Users/hamuchan214/Documents/GitHub/Website/frontend && \
npm run build && \
rsync -avz --delete out/ robocon@mcweb.nagaokaut.ac.jp:~/Html/
```

## SSHで配置先を確認する

```bash
ssh robocon@mcweb.nagaokaut.ac.jp
ls ~/Html/
```
