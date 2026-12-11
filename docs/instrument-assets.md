# 楽器logの素材の作り方

楽器ごとに `public/instruments/<slug>/` へ置き、`app/content/instruments.ts` から参照する。

## 切り抜き写真（必須）

- 背景を透過した WebP。壁の一覧と詳細ページ上部の両方で使い、ページ遷移でも同じ画像がつながる。
- 縦長（目安 120:400 程度）にそろえると壁に並べたときに揃って見える。
- 手放した楽器などで撮影できない場合は、手元の写真から画像を生成して用意する。
- 壁のハンガーで挟む位置を `images.hanger` に入れる。`uv run --with pillow --with numpy python scripts/measure-hanger.py public/instruments/<slug>/cutout.webp` で測った値をそのまま使う。ネックが斜めの画像やヘッドが極端に大きい画像では外れることがあるので、壁で確認する。

## 3Dモデル（任意）

1. 楽器を撮影し、Tripo で GLB を生成する。
2. 圧縮して配置する。

   ```sh
   bunx @gltf-transform/cli optimize in.glb public/instruments/<slug>/model.glb \
     --compress false --texture-compress webp --texture-size 2048
   ```

   - 目安は1本 2〜5MB。Cloudflare Pages は1ファイル 25MiB まで。
   - 大きすぎる場合はまず `--texture-size 1024`、次に `--simplify true` を試す。
   - `--compress false` にしているのは、Draco / meshopt を使うとデコーダの配信と CSP の追加が必要になるため。それでも収まらないときに初めて検討する。
3. Tripo の圧縮前の出力はリポジトリに入れず、手元に保管する。

## 現在の切り抜き画像

- 実写から Nano Banana Pro で正面化し、Bria で背景を透過した生成画像。木目・傷・ロゴ・反射は実物と完全には一致しない。
- `gfc-gnrf7-300` は生成版の杢が実物と違ったため、実写の背景除去と平面回転だけの版。
- `guild-surfliner-reference` はメーカーの参考画像で、所有個体の写真ではない。
- `hex-b365` の参照写真は販売店の共通サンプルで、所有していた個体そのものかは未確認。
- Epiphone ES-336 は本体が写った写真が無く、画像も楽器データも未掲載。
