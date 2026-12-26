# 北海道未来創生協会 公式サイト

一般社団法人北海道未来創生協会の公式ウェブサイトです。

https://www.hokkaido-future.com

## 概要

北海道を想う人と組織が、立場や世代、地域を越えてつながることを目指す協会の、理念、事業、活動実績を紹介しています。

| ページ | 内容 |
| --- | --- |
| [TOP](https://www.hokkaido-future.com) | お知らせ、事業と実績の紹介 |
| [協会について](https://www.hokkaido-future.com/about) | 目指す未来、理事・顧問、協会概要 |
| [事業紹介](https://www.hokkaido-future.com/business) | 事業内容、活動実績、会員制度 |
| [協力者](https://www.hokkaido-future.com/supporters) | 協力者からのメッセージ |
| [お問い合わせ](https://www.hokkaido-future.com/contact) | お問い合わせフォーム |

## 技術構成

- Next.js 16（App Router）
- React 19 / TypeScript
- Tailwind CSS v4
- Vercel（ホスティング、アクセス解析）
- Formspree（お問い合わせフォーム）

アニメーションは CSS と標準のブラウザ API で実装し、OS の「視差効果を減らす」設定に対応しています。

## 開発

Node.js 24 で動作を確認しています。

```bash
npm ci
cp .env.example .env.local
npm run dev
```

http://localhost:3000 で確認できます。

```bash
npm run lint   # 静的検証
npm run build  # 本番ビルド
npm test       # E2Eテスト（ダミーの送信先でビルドして実行）
```

初回のテスト前に `npx playwright install chromium` でブラウザをインストールしてください。

## ディレクトリ構成

```text
src/
  app/         ページ、共通スタイル
  components/  共通コンポーネント
  content/     サイトの文言と掲載データ
  lib/         ユーティリティ
public/        画像
assets/        ロゴなどの原本
scripts/       ロゴ、OGP画像の生成スクリプト
```

## 権利について

掲載している文章、写真、ロゴの権利は、当協会または各権利者に帰属します。無断での転載、複製、再利用はご遠慮ください。

詳細は [LICENSE](LICENSE) を参照してください。
