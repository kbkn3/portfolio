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

## React Router の最適化検証（2026年12月1日）

インストール済みの React Router は 7.3.0。今回の作業開始時点の未コミット変更を含むビルドを比較元にした。既存の変更は維持し、`app/root.tsx` の未使用 loader と `app/routes/_main.portfolio.tsx` の固定データを返す loader を削除した。Portfolio は公開済みの `projects` を直接参照する。データはルートの JavaScript に入り、SSR の表示は維持される。

### 調べた手法と適用判断

| 手法・公式資料 | この実装での判断 |
| --- | --- |
| [ルート単位の自動コード分割](https://reactrouter.com/7.3.0/explanation/code-splitting) | 導入済み。生成ビルドでルートごとのチャンクを確認。手動の `React.lazy` は追加しない。 |
| [データ取得のサーバー往復削減](https://reactrouter.com/7.3.0/how-to/client-data) | 採用。固定データには `clientLoader` やキャッシュも不要なので、loader 自体を削除した。 |
| [リンクの prefetch](https://reactrouter.com/api/components/Link#prefetch) | タブの `prefetch="intent"` は導入済み。`render` / `viewport` への拡大は、Timeline の取得を閲覧前に増やすため今回採用しない。 |
| [shouldRevalidate](https://reactrouter.com/7.3.0/start/framework/route-module#shouldrevalidate) | 静的 loader を削除したため追加不要。外部記事を取得する Timeline に常時 `false` を指定すると更新を見逃すので維持。 |
| [clientLoader のキャッシュ](https://reactrouter.com/7.3.0/how-to/client-data#client-side-caching) | 固定データへの重複キャッシュは追加しない。Timeline は既存のサーバー側キャッシュを維持。ブラウザ側にも持つ場合は鮮度・再検証方針が必要。 |
| [Suspense によるストリーミング](https://reactrouter.com/7.3.0/how-to/suspense) | Timeline の外部 API 待ちを分離する候補。既に API は並列取得される。今回は変更せず、キャッシュミス時の TTFB、一覧表示完了、CLS と失敗表示を次の検証対象とする。改善は未実測。 |
| [事前レンダリング](https://reactrouter.com/7.3.0/how-to/pre-rendering) | Portfolio・プライバシーページは候補。現行設定では Cloudflare 互換性を理由に無効。今回その制約は再検証しておらず、Pages の静的配信・Functions への振り分けを含む検証が必要なため未適用。 |
| [HTTP キャッシュヘッダー](https://reactrouter.com/7.3.0/how-to/headers) | 外部 API のキャッシュは既存実装を維持。HTML のキャッシュ追加はデプロイ時の旧チャンク参照と更新反映の検証が必要なため未適用。 |
| [遅延ルート探索](https://reactrouter.com/explanation/lazy-route-discovery) | ブラウザで既存の `/__manifest` 通信を確認。現行版にない最新の `routeDiscovery` 設定は追加しない。 |
| クライアント側 export の追加分割 | 7.3.0 の型定義に `unstable_splitRouteModules` はあるが、アプリに `clientLoader` / `clientAction` / `HydrateFallback` がないため追加しない。 |

### 計測結果

変更前後の本番ビルドを別の Node サーバーで起動し、Chromium で各3回交互に計測した。390 × 844、東京タイムゾーン、新規コンテキスト、CPU 4倍、CDP の回線設定は遅延100 ms・下り200 KiB/s・上り100 KiB/s。ブラウザからの外部通信は遮断し、サーバーの外部記事取得は既存のまま。リクエスト interception を併用しており、回線設定どおりの遅延が全リクエストにかかる保証はない。絶対時間を本番の予測値には使わない。

初回 `/portfolio` の表示後、Timeline に移り、Portfolio に戻った際のクリック操作開始から表示完了までを測った。遷移時はルートモジュールが既に読み込まれている。データ通信数には intent prefetch を含む。時間は3回の中央値。

| 指標 | 変更前 | 変更後 |
| --- | ---: | ---: |
| Portfolio 再訪時のデータ通信数 | 2件 | 0件 |
| Portfolio 再訪時間 | 177 ms | 110 ms |
| 初回 HTML 転送量 | 9,101 B | 8,414 B |
| 初回 JavaScript 転送量 | 128,722 B | 129,751 B |
| 初回 HTML＋JavaScript 転送量 | 137,823 B | 138,165 B |
| 初回 LCP | 560 ms | 548 ms |
| 初回 CLS | 0 | 0 |

再訪時間の各試行は変更前177 / 178 / 172 ms、変更後110 / 119 / 106 ms。初回転送量は342 B増える。LCP の差は小さく改善とは判定しない。採用理由は固定データの取得通信と再訪時の待ち時間の削減。初回に Timeline から Portfolio へ移動する場合の所要時間や本番 Web Vitals の改善は未計測。

### 検証と制約

- `npm run build`、`npm run typecheck`、`npm test`（69件）が成功。
- 3回ともプロジェクト表示内容が変更前後で一致し、Timeline への遷移、戻る・進むが成功。ブラウザの未処理例外なし。
- HTTP の直接アクセスで `/`、`/portfolio`、`/sono-habit/privacy` が200、存在しないルートが404。JavaScript を実行しない応答本文にもページ内容が存在する。
- ビルド結果の root と Portfolio に loader がないことを assert で確認。loader の利用側を全検索し、削除した値を他のルートが参照していないことを確認。
- 変更した2ファイルの Biome check には、変更前からの JSON-LD 用 `dangerouslySetInnerHTML` の指摘が1件残る。今回は固定データの読み込み経路だけを変更し、この箇所は変更しない。
- プロジェクト情報は従来から公開されている。今後、ユーザー別データや秘密情報に変更する場合は直接 import を続けずサーバー側で扱う。
- 本番デプロイ、Cloudflare 上での再計測、新規テストファイルの追加は行っていない。

### 公式以外の文献による追加調査

実装者本人の記事・サンプルと講演資料を確認した。古い Remix / React Router 6 の記事は考え方の参考とし、API やブラウザの挙動を7.3.0へそのまま移植しない。以下の適用判断は、このリポジトリのコードと照合した判断であり、記事がこのサイトでの改善を保証するものではない。

| 文献 | 得られる知見 | このサイトへの適用判断 |
| --- | --- | --- |
| Sergio Xalambrí — [Fix double data request when prefetching in Remix](https://sergiodxa.com/tutorials/fix-double-data-request-when-prefetching-in-remix) | 先読みしたデータをブラウザが再利用できない場合、クリック時に再取得する。短い HTTP キャッシュを使う例がある。 | Timeline の `.data` 応答のキャッシュは追加検証候補。サーバー内の Cache API とブラウザの応答キャッシュは別物。成功・失敗応答、更新反映、Single Fetch のヘッダーを確認する。 |
| Sergio Xalambrí — [Avoid waterfalls of queries in Remix loaders](https://sergiodxa.com/tutorials/avoid-waterfalls-of-queries-in-remix-loaders) | loader 間が並列でも、loader 内の逐次 `await` は直列待ちを作る。依存のない処理を先に開始する。 | Qiita / Zenn は既に `Promise.all` で並列。ここを変更する必要はない。 |
| Ruben Casas — [React Router 6.4 Code-Splitting](https://medium.com/weekly-webtips/react-router-6-4-code-splitting-e754eef214a4)（2022年） | コンポーネントのチャンク取得後に loader を開始すると待ち時間が直列になる。コード分割とデータ取得の並列性を両方見る。 | Data Router 向けの当時の手動分割例。現行の Framework Mode にコピーせず、今後 `clientLoader` を追加する際のネットワーク検証に使う。 |
| TkDodo — [React Query meets React Router](https://tkdodo.eu/blog/react-query-meets-react-router)（2022年） | 早期取得を担う router と、再訪時のデータ保持・鮮度を担うキャッシュの役割を分ける。 | Timeline の再訪待ちを減らす候補。ただし現状の規模では React Query を新規導入するより、まず HTTP キャッシュの効果を測る。 |
| Kent C. Dodds — [Caching for Cash](https://slides.com/kentcdodds/caching-for-cash) | キャッシュキー、鮮度、容量、同時リクエストの重複排除を扱う。キャッシュ追加の前に処理自体を減らす。 | 固定 loader の削除方針と整合する。`fetchWithCache` は未完了の取得を共有していないので、同時キャッシュミス時の重複取得は負荷試験候補。同一 isolate 内の共有だけでは複数 Worker 間の重複は防げない。 |
| Sergio Xalambrí — [Load only the data you need in Remix](https://sergiodxa.com/tutorials/load-only-the-data-you-need-in-remix) | 外部 API の全データを返さず、画面が使う項目に loader の返却値を絞る。 | Timeline の外部記事は既に項目を選別。未使用の `totalCount` は小さな削減候補だが、今回の文献調査では変更・計測していない。 |
| Sergio Xalambrí — [On-Demand Hydration in Remix](https://sergiodxa.com/articles/on-demand-hydration-in-remix) | JavaScript が不要なページでは `Scripts` を条件付きにしてハイドレーションを省く。 | 静的なプライバシーページは検証候補。メイン画面は Observer・OG取得・クライアント遷移を使うので一括適用しない。古い Remix のサンプルのため、React 19 / Router 7 の直アクセス・遷移・ScrollRestorationを検証する必要がある。 |

次に検証する優先候補は、Timeline の短いブラウザキャッシュと、静的プライバシーページの JavaScript 省略。前者は先読み結果の再利用、後者は初回 JavaScript の削減を測る。効果はまだ未計測で、今回追加したのは調査記録のみ。

前回計測の補足：Playwright の `browserContext.route()` は HTTP キャッシュを無効にする（[API の注意事項](https://playwright.dev/docs/api/class-browsercontext#browser-context-route)）。前回の2件→0件はその条件下の観測であり、通常ブラウザでも必ず2件発生するという意味ではない。loader 削除によるデータ通信不要化は確認済みだが、177 ms→110 ms を本番の改善率として扱わない。キャッシュの効果を検証する際は routing を使わずに再計測する。

### 追加候補の実装・比較

2026年12月1日、前節の候補を実装して検証した。今回の比較元は、固定 loader の削除を含む直前の作業ツリー。本番ビルドを別々の Node サーバーで起動し、Chromium で変更前・変更後を交互に各3回計測した。画面390 × 844、東京タイムゾーン、CPU 4倍、遅延100 ms・下り200 KiB/s・上り100 KiB/s。今回は request routing を使わず、HTTP キャッシュを有効にした。各試行は新規コンテキストで、外部通信も遮断していない。

採用した変更：

- Timeline の loader 応答に `Cache-Control: private, max-age=10` を付け、route の `headers` から送出する。先読みしたデータをクリック時と短時間の再訪に使える。loader の catch に入った失敗応答は `no-store`。未使用の `totalCount` も削除した。
- `/sono-habit/privacy` に限り root Layout の `Scripts` と `ScrollRestoration` を省略する。本文・CSS・外部リンクはSSRで表示でき、直アクセス時にReactの読み込みとハイドレーションが不要になる。他ページは従来どおり。SPA遷移で既に読み込まれたJavaScriptをアンロードする変更ではない。

| 指標 | 変更前 | 変更後 |
| --- | ---: | ---: |
| プライバシーページ初回 JavaScript 転送量 | 111,466 B | 0 B |
| Timeline の先読み完了後、クリックから表示まで（中央値） | 816 ms | 128 ms |
| 続けてPortfolioを経由したTimeline再訪（中央値） | 1,036 ms | 330 ms |
| 先読み・初回遷移・再訪の `.data` 実転送回数 | 3回 | 1回 |

初回遷移は変更前801 / 817 / 816 ms、変更後108 / 128 / 128 ms。再訪は変更前1,036 / 1,035 / 1,038 ms、変更後330 / 330 / 326 ms。操作時間はPlaywrightのクリック開始から対象セクション表示までで、操作待ちも含む。サーバーの外部API応答も含まれ、Cloudflare本番の改善率を示す数値ではない。ブラウザのResource Timingでは変更後の2回目以降のデータ転送量が0 Bとなり、キャッシュ再利用を確認した。

検証：

- 両版のプライバシーポリシー本文が3回とも一致。変更後の直アクセスではルート用スクリプトもルーターのグローバルオブジェクトも存在しない。
- SPAでPortfolioからプライバシーページへ遷移し、戻る・進む・再読み込み・外部リンクの存在を確認。404も維持し、ブラウザの未処理例外なし。
- 同じ `.data` を取得し、初回3,752 B、直後0 B、11秒後3,752 Bとなることをassertで確認。期限切れ後は再取得する。
- loaderを分離した検証では日付降順、`totalCount` の不在、成功時の10秒キャッシュ、例外時のエラー表示用データと `no-store` をassertで確認。
- Miniflare / workerdでも `/`、`/_root.data`、`/portfolio`、`/sono-habit/privacy` の200応答、キャッシュヘッダー、プライバシーページのスクリプト省略を確認。Pagesの本番配信設定を再現したものではない。
- ビルド・型チェック・既存69テストを実行。今回の追加検証は一時スクリプトで行い、テストファイルや依存ライブラリは追加していない。

重複取得の抑制も、`fetchWithCache` 内でURLごとの未完了Promiseを共有する案を実装してworkerdで比較した。同一isolateで同時10リクエストの外部取得が10回→1回となり、拒否後の再試行、`shouldCache: false`、異なるキー、古いキャッシュのバックグラウンド更新も検証した。最初のクライアントを切断しても後続は200となったが、切断に伴うworkerdのログが出た。この案は最終コードから除去した。リクエストに紐づく非同期処理をモジュール変数で共有する設計になり、複数isolateにも効果が及ばないため。[Cloudflareのグローバル状態に関する指針](https://developers.cloudflare.com/workers/best-practices/#do-not-store-request-scoped-state-in-global-scope)および [workers-best-practicesスキル](/Users/202204012/.codex/skills/workers-best-practices/SKILL.md)の「Never store request-scoped data in module-level variables」に照らした採用判断であり、実験でリクエスト間I/Oエラーを再現したという意味ではない。

制約：ブラウザキャッシュにより、サーバー側キャッシュに加えて最大10秒だけ古い記事一覧を表示する。外部API失敗を空配列へ変換する既存処理は変更していないため、部分的な記事欠落は成功応答として10秒キャッシュされ得る。プライバシーページに今後インタラクションを追加する場合はスクリプト省略の条件を見直す。本番デプロイ・本番計測は未実施。
