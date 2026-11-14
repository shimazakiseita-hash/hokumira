# 北海道未来創生協会 公式サイト

Next.js 16 App Router / TypeScript / Tailwind CSS v4。

## セットアップ

Node.js 24 を使用します。

```bash
source ~/.nvm/nvm.sh
nvm use 24.22.2
npm ci
cp .env.example .env.local
npm run dev
```

`npm run lint` で静的検証、`npm run build` で本番ビルドを実行します。
Vercel ではこのディレクトリをプロジェクトルートに指定します。

## 環境変数

- `NEXT_PUBLIC_SITE_URL`: 本番のサイトURL（予定: https://hokumira.com）。未指定時は Vercel の本番URL、次に localhost を使用します。
- `NEXT_PUBLIC_FORM_ENDPOINT`: Formspree互換のJSON送信先。未設定時はメールリンクを表示します。ビルド前に設定してください。
- `VERCEL_ENV=preview`: robots.txt でクロールを禁止します。

## 更新

全表示文言とメタデータは `src/content/site.ts` で編集します。
正式ロゴは `public/logo.png` を置き換え、同ファイルの `LOGO` の寸法を更新してください。
仮画像は `python3 scripts/generate-placeholder-assets.py` で再生成できます（Pillow と fontconfig が必要）。正式版への変更時はアイコンとOGP画像も更新してください。

## TODO

- 連絡先メールアドレスを確定し、`CONTACT_EMAIL` を更新。
- フォーム送信先を設定し、実際の送受信を確認。
- 正式ロゴ、アイコン、OGP画像へ差し替え（現在は英字の仮ロゴ）。
- 実績画像を用意し、`results` の `image` を設定。
- プライバシーポリシーを協会で確認。
- 本番ドメイン取得・接続と環境変数の設定。
- 会員制度の未確定条件を確定後に更新。
