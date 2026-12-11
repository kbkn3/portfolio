import type { Instrument, InstrumentSpec } from "~/lib/schemas"

export type SpecGroup = {
  group: string
  rows: { label: string; value: string }[]
}

// 日付は ISO 8601 の前方一致形式なので、文字列比較がそのまま時系列比較になる。
// 入手日の無いものは "~" (どの数字より大きい) として末尾に寄せ、sort の安定性でデータ順を保つ
export function sortByAcquired(list: Instrument[]): Instrument[] {
  const key = (i: Instrument) => i.acquiredOn ?? "~"
  return [...list].sort((a, b) =>
    key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0,
  )
}

export function findInstrument(
  list: Instrument[],
  slug: string,
): Instrument | undefined {
  return list.find((i) => i.slug === slug)
}

const year = (date: string) => date.slice(0, 4)

export function wallLabel(instrument: Instrument): string {
  const { acquiredOn, releasedOn } = instrument
  const from = acquiredOn ? year(acquiredOn) : ""
  if (instrument.status === "owned") return from && `${from}-`
  const period =
    from || releasedOn ? `${from}-${releasedOn ? year(releasedOn) : ""}` : ""
  return period ? `${period} 手放した` : "手放した"
}

// view-transition-name は custom-ident なので数字始まりの slug でも有効になるよう接頭辞を付ける
export function viewTransitionName(slug: string): string {
  return `instrument-${slug}`
}

type Rows = [label: string, value: string | undefined][]

export function specRows(spec: InstrumentSpec): SpecGroup[] {
  const groups: [string, Rows][] = [
    [
      "基本",
      [
        ["メーカー", spec.basic?.maker],
        ["モデル", spec.basic?.model],
        ["製造年", spec.basic?.year],
        ["製造国", spec.basic?.country],
        ["弦の本数", spec.basic?.strings],
        ["重さ", spec.weight],
      ],
    ],
    [
      "ボディ",
      [
        ["材", spec.body?.wood],
        ["塗装", spec.body?.finish],
        ["色", spec.body?.color],
      ],
    ],
    [
      "ネック",
      [
        ["材", spec.neck?.wood],
        ["接合", spec.neck?.joint],
        ["シェイプ", spec.neck?.shape],
        ["スケール", spec.neck?.scale],
        ["指板", spec.neck?.fingerboard],
        ["指板R", spec.neck?.radius],
        ["フレット", spec.neck?.frets],
        ["ナット", spec.neck?.nut],
      ],
    ],
    [
      "電装",
      [
        ...(spec.electronics?.pickups ?? []).map((p): Rows[number] => [
          p.position ? `PU (${p.position})` : "PU",
          p.name,
        ]),
        ["コントロール", spec.electronics?.controls],
        ["プリアンプ", spec.electronics?.preamp],
      ],
    ],
    [
      "ハードウェア",
      [
        ["ブリッジ", spec.hardware?.bridge],
        ["ペグ", spec.hardware?.tuners],
        ["ピックガード", spec.hardware?.pickguard],
      ],
    ],
    ["弦", [["セット", spec.strings?.set]]],
    ["その他", (spec.other ?? []).map((o): Rows[number] => [o.label, o.value])],
  ]

  return groups
    .map(([group, rows]) => ({
      group,
      rows: rows.flatMap(([label, value]) => (value ? [{ label, value }] : [])),
    }))
    .filter((g) => g.rows.length > 0)
}
