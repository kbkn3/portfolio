import { describe, expect, it } from "vitest"
import {
  findInstrument,
  sortByAcquired,
  specRows,
  viewTransitionName,
  wallLabel,
} from "~/lib/instruments"
import { type Instrument, instrumentSchema } from "~/lib/schemas"

function make(overrides: Partial<Instrument>): Instrument {
  return {
    slug: "sample",
    name: "Sample",
    kind: "bass",
    status: "owned",
    acquiredOn: "2018",
    images: { cutout: "/instruments/sample/cutout.webp", gallery: [] },
    spec: {},
    modifications: [],
    ...overrides,
  }
}

describe("sortByAcquired", () => {
  it("精度の違う日付を入手順に並べる", () => {
    const list = [
      make({ slug: "c", acquiredOn: "2019-01-15" }),
      make({ slug: "a", acquiredOn: "2018" }),
      make({ slug: "b", acquiredOn: "2018-04" }),
    ]
    expect(sortByAcquired(list).map((i) => i.slug)).toEqual(["a", "b", "c"])
  })

  it("同じ日付はデータ順を保ち、入力を変更しない", () => {
    const list = [
      make({ slug: "x", acquiredOn: "2020" }),
      make({ slug: "y", acquiredOn: "2020" }),
    ]
    const before = list.map((i) => i.slug)
    expect(sortByAcquired(list).map((i) => i.slug)).toEqual(["x", "y"])
    expect(list.map((i) => i.slug)).toEqual(before)
  })
})

describe("wallLabel", () => {
  it("所有中は入手年から", () => {
    expect(wallLabel(make({ acquiredOn: "2018-04" }))).toBe("2018-")
  })

  it("手放したものは期間と注記", () => {
    expect(
      wallLabel(
        make({
          status: "released",
          acquiredOn: "2015",
          releasedOn: "2021-06",
        }),
      ),
    ).toBe("2015-2021 手放した")
  })
})

describe("specRows", () => {
  it("空のグループと値を除く", () => {
    expect(specRows({ body: { wood: "Alder" }, neck: {} })).toEqual([
      { group: "ボディ", rows: [{ label: "材", value: "Alder" }] },
    ])
  })

  it("PU は位置ごと、その他はそのまま1行にする", () => {
    expect(
      specRows({
        electronics: {
          pickups: [
            { position: "Neck", name: "SJB-1" },
            { position: "Bridge", name: "SJB-1b" },
          ],
        },
        other: [{ label: "シールド", value: "銅箔" }],
      }),
    ).toEqual([
      {
        group: "電装",
        rows: [
          { label: "PU (Neck)", value: "SJB-1" },
          { label: "PU (Bridge)", value: "SJB-1b" },
        ],
      },
      { group: "その他", rows: [{ label: "シールド", value: "銅箔" }] },
    ])
  })
})

describe("findInstrument", () => {
  it("存在しない slug は undefined", () => {
    expect(findInstrument([make({})], "no-such")).toBeUndefined()
  })
})

describe("viewTransitionName", () => {
  it("custom-ident として有効になるよう接頭辞を付ける", () => {
    expect(viewTransitionName("1979-p-bass")).toBe("instrument-1979-p-bass")
  })
})

describe("instrumentSchema", () => {
  it("手放したのに releasedOn が無いと失敗", () => {
    expect(
      instrumentSchema.safeParse(make({ status: "released" })).success,
    ).toBe(false)
  })

  it("日付の区切りがスラッシュだと失敗", () => {
    expect(
      instrumentSchema.safeParse(make({ acquiredOn: "2018/04" })).success,
    ).toBe(false)
  })

  it("slug に大文字やアンダースコアがあると失敗", () => {
    expect(
      instrumentSchema.safeParse(make({ slug: "Jazz_Bass" })).success,
    ).toBe(false)
  })

  it("最小構成は成功", () => {
    expect(instrumentSchema.safeParse(make({})).success).toBe(true)
  })
})
