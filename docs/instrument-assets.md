# 楽器logの素材の作り方

楽器ごとに `public/instruments/<slug>/` へ置き、`app/content/instruments.ts` から参照する。

## 切り抜き写真（必須）

- 背景を透過した WebP。壁の一覧と詳細ページ上部の両方で使い、ページ遷移でも同じ画像がつながる。
- 縦長（目安 120:400 程度）にそろえると壁に並べたときに揃って見える。
- 手放した楽器などで撮影できない場合は、手元の写真から画像を生成して用意する。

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

## サンプル素材

- `public/instruments/sample-bass/model.glb`: Khronos glTF-Sample-Assets の [Lantern](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Lantern)（CC0-1.0）を上記コマンドで圧縮したもの。
- `public/instruments/sample-*/cutout.svg`: 仮の切り抜き画像。実データに差し替えたら削除する。
