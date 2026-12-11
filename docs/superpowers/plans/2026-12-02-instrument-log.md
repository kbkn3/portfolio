# 楽器log Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/instruments`（壁一覧）と `/instruments/<slug>`（3D・写真・Spec・改造履歴）を追加する。

**Architecture:** 楽器データは `app/content/instruments.ts` に置き、`app/lib/schemas.ts` の zod スキーマで検証する。並び順・名札・Spec 表示行は `app/lib/instruments.ts` の純関数にする。2ルートとも `_main` レイアウトの外に置く。一覧から詳細へは `<Link viewTransition>` と共通の `view-transition-name` でつなぐ。`<model-viewer>` は詳細ページのクライアント側でだけ動的 import する。

**Tech Stack:** React Router v7（SSR / Cloudflare Pages）、Tailwind v4、zod v4、vitest、`@google/model-viewer@4.4.0` と peer の `three`、`@gltf-transform/cli`（手元で使うだけ。依存には追加しない）

**Spec:** `docs/superpowers/specs/2026-12-02-instrument-log-design.md`

## Global Constraints

- 既存の `/`・`/portfolio` に three / model-viewer を含むチャンクを読み込ませない。一覧 `/instruments` にも読み込ませない。
- 購入価格・入手先・シリアルはスキーマにも持たせない。
- 日付は `YYYY` / `YYYY-MM` / `YYYY-MM-DD` のいずれも可。並び順は文字列比較で、同値ならデータ順。
- `images.cutout` は必須。ギャラリー画像は `alt` 必須。
- Spec の値はすべて任意の文字列。空のグループは表示しない。
- GLB は `public/instruments/<slug>/model.glb`、写真は `public/instruments/<slug>/` に置き、1ファイル 25MiB 未満とする。
- CSP の変更は必要最小限（GLTFLoader の埋め込みテクスチャ用に `img-src` へ `blob:` を足すのが基本）。
- Biome（2スペース、80桁）、`~/` エイリアスを使う。コメントは「なぜ」だけ書く。
- タブ（`_main.tsx`）には追加しない。

## Review Focus

1. 存在しない slug → 404 になること（500 や空ページにしない）。Task 3 でテストする。
2. 日付の精度が混在していても入手順に並ぶこと（例: `"2018"` < `"2018-04"` < `"2019-01-15"`）。Task 1 でテストする。
3. GLB の読み込みに失敗したとき、または `model` が無いときは写真のまま止まること（スピナーが回り続けたり空白になったりしない）。Task 4 で手動確認する。
4. Spec の一部グループだけ埋まっている楽器で、空のグループ見出しが出ないこと。Task 1 でテストする。
5. 詳細から戻るときに、写真が壁の元の位置へ戻るよう逆向きに動き、一覧のスクロール位置が保たれること。Task 3 で手動確認する。

---

### Task 1: スキーマ・データ・純関数

**Files:**
- Modify: `app/lib/schemas.ts`（末尾に `// ===== Instrument =====` セクションを追加）
- Create: `app/content/instruments.ts`
- Create: `app/lib/instruments.ts`
- Test: `app/lib/instruments.test.ts`、`app/content/content.test.ts`（楽器データの describe を追加）

**Interfaces:**
- Produces:
  - `instrumentSchema`、`type Instrument`、`type InstrumentSpec`
  - `instruments: Instrument[]`（`app/content/instruments.ts`）
  - `sortByAcquired(list: Instrument[]): Instrument[]`（破壊しない、安定ソート）
  - `findInstrument(list: Instrument[], slug: string): Instrument | undefined`
  - `wallLabel(i: Instrument): string`。所有中なら `"2018-"`、手放したものなら `"2015-2021 手放した"`。表示するのは年だけ。
  - `specRows(spec: InstrumentSpec): { group: string; rows: { label: string; value: string }[] }[]`。値の無い行と、行が0件のグループは除く。
  - `viewTransitionName(slug: string): string`。`` `instrument-${slug}` `` を返す（custom-ident は数字で始められないため、接頭辞を付ける）。

スキーマの要点（zod v4。既存の書き方に合わせて `z.optional(...)` を使う）:
- 日付: `z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/)`
- `slug`: `/^[a-z0-9]+(-[a-z0-9]+)*$/`
- `kind: z.enum(["guitar","bass"])`、`status: z.enum(["owned","released"])`、`acquiredOn`、`releasedOn?`。`status === "released"` のときは `releasedOn` を必須にする（`.refine`）。
- `images: { cutout: string, gallery: {src, alt}[] }`、`model?: string`
- `spec`: `basic { maker, model, year, country, strings }`、`body { wood, finish, color }`、`neck { wood, joint, shape, scale, fingerboard, radius, frets, nut }`、`electronics { pickups: {position, name}[], controls, preamp }`、`hardware { bridge, tuners, pickguard }`、`strings { set }`、`weight`、`other: {label, value}[]`。グループもフィールドもすべて任意。
- `modifications: { date, part, before, after, note?, images?: {src, alt}[] }[]`
- `specRows` の見出しとラベルは日本語（基本／ボディ／ネック／電装／ハードウェア／弦／その他、メーカー、材 など）。表示文言は1か所にまとめる。

- [ ] **Step 1: 失敗するテストを書く（`app/lib/instruments.test.ts`）**
  - `sortByAcquired`: `["2019-01-15","2018","2018-04"]` → `["2018","2018-04","2019-01-15"]`。同じ日付が2件あればデータ順を保つ。入力配列は変更しない。
  - `wallLabel`: owned `acquiredOn:"2018-04"` → `"2018-"`。released `"2015"`〜`"2021-06"` → `"2015-2021 手放した"`。
  - `specRows`: `{ body: { wood: "Alder" }, neck: {} }` → `[{ group: "ボディ", rows: [{ label: "材", value: "Alder" }] }]`。`pickups` は位置ごとに1行（label は `"PU (Neck)"` 形式）。`other` は label と value をそのまま1行にする。
  - `findInstrument`: 存在しない slug → `undefined`。
  - `instrumentSchema`: `releasedOn` の無い released → 失敗。`"2018/04"` → 失敗。`"Jazz_Bass"` という slug → 失敗。
- [ ] **Step 2: `bun run test app/lib/instruments.test.ts` を実行し、FAIL（import できない）になることを確認する**
- [ ] **Step 3: スキーマと純関数を実装し、`app/content/instruments.ts` にサンプルを2本入れる**（所有中のベース1本に `model: "/instruments/sample-bass/model.glb"` を付ける。手放したギター1本には model を付けない）
- [ ] **Step 4: `content.test.ts` に「全 instruments がスキーマに適合する」「slug が一意」を追加する**
- [ ] **Step 5: `bun run test && bun run typecheck` → 両方 PASS**
- [ ] **Step 6: Commit** `feat(instruments): add schema, data and helpers`

### Task 2: 一覧ページ（壁）

**Files:**
- Create: `app/routes/instruments._index.tsx`（`instruments.tsx` にしないこと。flatRoutes では `instruments.$slug` の親レイアウトになってしまう）
- Create: `app/components/instruments/InstrumentWall.tsx`
- Modify: `app/app.css`（壁の背景クラス `.instrument-wall` を追加。詳細ページでも同じクラスを使う）

**Interfaces:**
- Consumes: `instruments`、`sortByAcquired`、`wallLabel`、`viewTransitionName`
- Produces: `.instrument-wall`（CSS クラス）。詳細ページでも、切り抜き写真の `<img>` に同じ `style={{ viewTransitionName: viewTransitionName(slug) }}` を付ける。

- [ ] **Step 1: ルートと meta を実装する。** `meta` は `_main.portfolio.tsx` の形式を写す（title は `Instruments | kbkn3's portfolio`、canonical は `https://kbkn3.com/instruments`）。データは route module から直接 import する（`_main.portfolio.tsx` と同じやり方。公開しない項目はスキーマに無い）。
- [ ] **Step 2: `InstrumentWall` を実装する。**
  - `sortByAcquired` の順に並べる。PC（`md:` 以上）では2段のグリッド（1段 = `Math.ceil(n/2)` 本）、スマホでは1段の横スクロール（`overflow-x-auto`、`snap-x`）。
  - 1本ごとに `<Link to={`/instruments/${slug}`} viewTransition prefetch="intent">` で囲み、中にフック（ペグ）・切り抜き画像・名札を置く。手放したものは `opacity-50`。
  - 切り抜き画像は `loading="lazy"`、`alt` は楽器名、`width`・`height` を指定する（CLS 対策）。
  - ホバーで `rotate` を少し付ける。`motion-reduce:` のときは付けない。
- [ ] **Step 3: 動作確認。** `bun run dev` で `/instruments` を開き、PC 幅で2段、375px 幅で横スクロールになることを見る。手放したものが薄く表示されることも見る。DevTools の Network で、`model-viewer` や `three` を含む JS が読み込まれていないことを確認する。
- [ ] **Step 4: `bun run check && bun run typecheck` → エラーなし**
- [ ] **Step 5: Commit** `feat(instruments): add wall list page`

### Task 3: 詳細ページ（3Dなし）

**Files:**
- Create: `app/routes/instruments.$slug.tsx`
- Create: `app/components/instruments/SpecTable.tsx`、`app/components/instruments/ModificationLog.tsx`
- Test: `app/lib/instruments.test.ts`（loader のテストを追加）

**Interfaces:**
- Consumes: `findInstrument`、`specRows`、`viewTransitionName`、`.instrument-wall`
- Produces: `loader({ params }): { instrument: Instrument }`。見つからなければ `throw new Response(null, { status: 404 })`。上部の写真を表示する領域は、Task 4 で `<InstrumentHero>` に差し替えられるよう、1つの要素にまとめておく。

- [ ] **Step 1: 失敗するテストを書く。** route module の `loader` を import する。`loader({ params: { slug: "no-such" } } as never)` が `status === 404` の Response を throw すること。既存の slug なら `instrument.slug` が一致すること。
- [ ] **Step 2: `bun run test` で FAIL を確認する**
- [ ] **Step 3: loader、meta（楽器名を title と og:title に入れる）、本体を実装する。**
  - 上部は `.instrument-wall` を背景にして、切り抜き写真（`viewTransitionName` 付き、`loading="eager"`）を表示する。
  - その下に写真ギャラリー、`SpecTable`（`specRows` を `<dl>` か `<table>` で表示）、`ModificationLog`（日付の降順。`before → after`、note、任意の画像）を並べる。
  - 一覧へ戻るリンクも `viewTransition` にする。
- [ ] **Step 4: `bun run test` → PASS**
- [ ] **Step 5: 手動確認（Review Focus 1・5）。** 一覧で写真をクリックすると、拡大しながら移動して詳細ページに入ること。戻ると壁の元の位置へ戻り、スクロール位置が保たれていること。`/instruments/no-such` で 404 になること。View Transitions に対応していない Firefox などでも、普通に遷移すること。
- [ ] **Step 6: Commit** `feat(instruments): add detail page`

### Task 4: 3D表示

**Files:**
- Modify: `package.json`（`bun add @google/model-viewer three`）
- Create: `app/components/instruments/InstrumentHero.tsx`
- Create: `app/types/model-viewer.d.ts`（`model-viewer` の JSX 型。パッケージに型が付いていればそれを使い、このファイルは作らない）
- Modify: `app/routes/instruments.$slug.tsx`（上部を `<InstrumentHero>` に差し替える）
- Modify: `app/root.tsx`（CSP。`img-src` に `blob:` を追加する。ほかに必要と判明したものだけ足す）
- Create: `public/instruments/sample-bass/model.glb`（Khronos glTF-Sample-Assets から小さなモデルを1つ。ライセンスは CC0 か CC-BY のものを選び、出典を Task 5 の手順書に書く）

**Interfaces:**
- Consumes: `Instrument`、`viewTransitionName`
- Produces: `InstrumentHero({ instrument }: { instrument: Instrument })`

- [ ] **Step 1: `InstrumentHero` を実装する。**
  - まず切り抜き写真を表示する（Task 3 と同じ要素）。
  - `instrument.model` があるときだけ、`useEffect` の中で `import("@google/model-viewer")` する。SSR ではこのモジュールが `window` に触るため、トップレベルで import してはいけない。
  - `<model-viewer src alt camera-controls>` を写真に重ね、背景は透明（`style` の `background-color: transparent`）にする。`load` イベントで写真から3Dへ `opacity` をクロスフェードする。`error` イベントが来たら写真のまま止める。
  - Draco / meshopt を使わない圧縮手順（Task 5）にするので、デコーダの配信は不要。もし使うことにしたら、`ModelViewerElement.meshoptDecoderLocation` を最初の要素を生成する前に自分のサイトのパスへ設定し、CSP も合わせて直す。
- [ ] **Step 2: 手動確認（Review Focus 3）。**
  - sample-bass では写真が出たあと3Dにフェードし、ドラッグで回せること。
  - model の無いギターでは写真のままで、Network に model-viewer のチャンクが出ないこと。
  - `model` のパスを存在しないものに書き換えると、写真のまま止まること。
  - Console に CSP 違反が出ていないこと。
- [ ] **Step 3: バンドルの確認。** `bun run build` を実行する。`bun run start` で `/`・`/portfolio`・`/instruments` を開き、Network に model-viewer と three のチャンクが出ないことを確認する。詳細ページでだけ読み込まれることも確認する。
- [ ] **Step 4: `bun run check && bun run typecheck && bun run test` → すべて PASS**
- [ ] **Step 5: Commit** `feat(instruments): add 3D model viewer to detail page`

### Task 5: sitemap と素材の手順書

**Files:**
- Modify: `app/routes/sitemap[.]xml.tsx`（`/instruments` と各 `/instruments/<slug>` を追加。`changefreq: "monthly"`、priority は一覧 `0.6`、詳細 `0.5`）
- Create: `docs/instrument-assets.md`

- [ ] **Step 1: sitemap に追加する。** `instruments` から生成する。`curl localhost:5173/sitemap.xml` に、一覧と2本分の `<loc>` が含まれることを確認する。
- [ ] **Step 2: `docs/instrument-assets.md` を書く。** 短く次の内容をまとめる。
  - 撮影 → Tripo で GLB を生成 → 圧縮: `bunx @gltf-transform/cli optimize in.glb public/instruments/<slug>/model.glb --compress false --texture-compress webp --texture-size 2048`（フラグは `--help` で確認してから書く。目安は2〜5MB。超えるなら `--simplify` を試す。それでも超えるなら meshopt とデコーダの配信を検討する）
  - 切り抜き写真の作り方: 背景透過の WebP。撮影できない楽器は画像を生成して用意する。
  - Tripo の圧縮前の出力はリポジトリに入れない。
  - サンプル GLB の出典とライセンス。
- [ ] **Step 3: `bun run check && bun run typecheck && bun run test && bun run build` → すべて成功**
- [ ] **Step 4: Commit** `feat(instruments): add sitemap entries and asset guide`
