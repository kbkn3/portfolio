# パフォーマンスの計測計画

1. **本番のブラウザ計測を確認する。** `kbkn3.com` の `/` と `/portfolio` でビーコンの読み込みと `/cdn-cgi/rum` の応答を確認し、Cloudflare GraphQL Analytics でサイト別・期間別にページ読み込みと Web Vitals の件数を確認する。2026年12月1日の確認では両ページの受信口が HTTP 204 を返した。確認前の7日間にはページ読み込み1件、Web Vitals 2件が集計されていた。HTML リクエスト数はボット等を含むため、差を計測漏れ率として扱わない。
2. **Pages Functions の処理を観測する。** ダッシュボードの Functions Metrics で実行数、エラー、CPU 時間と実行時間を確認する。例外が起きた場合は対象デプロイの Functions ログを開いてから再現する。応答の `Server-Timing: pages` はアプリのハンドラーに入ってから応答を返すまでの経過時間を示す。ストリーミング本文の完了時間は含まない。キャッシュの有無で分けて測り、ブラウザの TTFB と突き合わせる。
3. **ハイドレーションを検証する。** 本番相当のビルドと本番の両方で、2ページへの直接アクセスとサイト内遷移を確認する。ブラウザ、タイムゾーン、ビーコン有無を記録し、再現条件を固定する。修正前に同条件でエラーを観測し、修正後にエラーが消えて内容とナビゲーションが正常であることを確認する。
4. **同じ条件で最適化の前後を比較する。** 本番相当のビルドを固定したモバイル条件で複数回計測し、LCP、CLS、TBT、TTFB、JavaScript 転送量の中央値とコミットを記録する。実ユーザーの Web Vitals は件数を併記し、件数が少ない期間はラボ計測を改善の判定に使う。

Pages Functions のライブログは保存されない。保持されたログやトレースが必要になった場合は、Workers Static Assets への移行をプレビュー環境で検証し、同一ルートの応答、キャッシュ、RUM、デプロイの切り戻しを確認してから本番切り替えを判断する。

## ハイドレーションの再現と検証

2026年12月1日、React 18 の本番ビルドとローカルビルドで、Codex 内蔵ブラウザが `<html>` 直下に追加する `div#codex-browser-sidebar-comments-root` によりハイドレーションが失敗した。開発ビルドのログで余分な `div` を確認した。通常の Chromium では本番の同じページで再現しなかった。

React 19 の Pages 相当ビルドでは、同じ追加要素がある状態で `/portfolio` の表示、`/` へのサイト内遷移、`/` の再読み込みが通り、エラーも出なかった。Pages Functions の SSR には React の `server.edge` エントリーポイントを使用する。

## 変更前後の計測

GitHub Actions の Performance は、対象コミットを本番モードで起動し、Lighthouse のモバイル設定で両ページを3回ずつ測る。コミット SHA が付いた成果物から JSON と HTML のレポートを取得できる。外部 API や画像の応答のばらつきも含むため、複数回の結果を確認して前後を比較する。

手元では `npm run build` のあと、Chrome を使える環境で次を実行する。レポートは `build/lighthouse` に保存される。

```sh
npm exec --yes --package=@lhci/cli@0.16.1 -- lhci autorun --config=lighthouserc.cjs
```

2026年12月1日、`26ed16e` と変更後の本番ビルドをローカルの同じ Node サーバーで起動し、Chromium で `/portfolio` を各3回測った。画面は390 × 844、東京タイムゾーン、CPU 4倍スロットリング、回線は遅延100 ms・下り200 KB/s。毎回新規ブラウザコンテキストを使用し、外部リソースへの通信は両方で遮断した。

| 指標（中央値） | 変更前 | 変更後 |
| --- | ---: | ---: |
| LCP | 532 ms | 544 ms |
| CLS | 0 | 0 |
| TTFB | 102 ms | 103 ms |
| JavaScript 転送量 | 122,419 B | 128,828 B |
| 対象画像の初期転送量 | 1,323,669 B | 0 B |

画像はスクロール後に読み込まれることを3回とも確認した。画像ファイル自体も 1,323,369 B から 602,464 B に縮小した。OG データの検証コードは、必要な API 応答が到着したときに読み込む。今回の試行では LCP の改善は確認できなかった。

本番で圧縮転送しても約 240 KB あった favicon は、既存の 16、24、32、48 px のフレームを残し、ファイルを 305,554 B から 17,542 B に縮小した。

最初の Lighthouse CI では `/portfolio` の総転送量中央値が約 5.21 MB だった。最も大きいリクエストは約 4.06 MB の雀魂牌譜検討サポーターの GIF だったため、全99フレームとフレームごとの表示時間を維持し、800 × 500 px のアニメーション WebP（1,409,736 B）に変更した。

- [Pages Functions のメトリクス](https://developers.cloudflare.com/pages/functions/metrics/)
- [Pages Functions のデバッグとログ](https://developers.cloudflare.com/pages/functions/debugging-and-logging/)
- [Pages から Workers への移行](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/)
