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

- `NEXT_PUBLIC_SITE_URL`: 本番のサイトURL（予定: https://www.hokkaido-future.com）。未指定時は Vercel の本番URL、次に localhost を使用します。
  hokumira.vercel.app は上記URLにリダイレクトされます。
- `NEXT_PUBLIC_FORM_ENDPOINT`: Formspree互換のJSON送信先。未設定時はメールリンクを表示します。ビルド前に設定してください。
- `GOOGLE_SITE_VERIFICATION=`: Google Search Console の所有権確認コード（未設定時はタグを出力しません）。
- `VERCEL_ENV=preview`: robots.txt でクロールを禁止します。

## 更新

全表示文言とメタデータは `src/content/site.ts` で編集します。
ロゴの原本は `assets/logo/` に保管します（公開対象外）。
`python3 scripts/generate-logo-assets.py` で公開用ロゴ、アイコン、OGP画像を再生成できます（Pillow が必要）。生成サイズを変更した場合は `src/content/site.ts` の `LOGO` の寸法も更新してください。

`python3 scripts/generate-results-photo.py 元画像のパス` で先行実績の集合写真を再生成できます（Pillow が必要）。

## TODO

- 連絡先メールアドレスを確定し、`CONTACT_EMAIL` を更新。
- フォーム送信先を設定し、実際の送受信を確認。
- SVG版があれば差し替え。
- プライバシーポリシーを協会で確認。
- 本番ドメイン取得・接続と環境変数の設定。
- 会員制度の未確定条件を確定後に更新。
