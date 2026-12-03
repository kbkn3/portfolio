import type { Instrument } from "~/lib/schemas"

// サンプル。実データに差し替えるまで本番にもそのまま表示される
export const instruments: Instrument[] = [
  {
    slug: "sample-bass",
    name: "Sample Jazz Bass",
    kind: "bass",
    status: "owned",
    acquiredOn: "2018-04",
    images: {
      cutout: "/instruments/sample-bass/cutout.svg",
      gallery: [],
    },
    model: "/instruments/sample-bass/model.glb",
    spec: {
      basic: { maker: "Fender", model: "Jazz Bass", strings: "4" },
      body: { wood: "Alder", color: "3-Color Sunburst" },
      neck: {
        wood: "Maple",
        joint: "ボルトオン",
        scale: '34" (864mm)',
        fingerboard: "Rosewood",
        radius: '9.5"',
        frets: "20F Medium Jumbo",
        nut: "38.1mm",
      },
      electronics: {
        pickups: [
          { position: "Neck", name: "Seymour Duncan SJB-1" },
          { position: "Bridge", name: "Seymour Duncan SJB-1b" },
        ],
        controls: "2V1T",
      },
      hardware: { bridge: "4-Saddle Vintage" },
      strings: { set: ".045-.105" },
      weight: "4.1kg",
    },
    modifications: [
      {
        date: "2020-02",
        part: "PU",
        before: "純正 Standard Jazz Bass",
        after: "Seymour Duncan SJB-1 / SJB-1b",
        note: "サンプルの改造履歴",
      },
    ],
  },
  {
    slug: "sample-guitar",
    name: "Sample Stratocaster",
    kind: "guitar",
    status: "released",
    acquiredOn: "2015",
    releasedOn: "2021-06",
    images: {
      cutout: "/instruments/sample-guitar/cutout.svg",
      gallery: [],
    },
    spec: {
      basic: { maker: "Fender", model: "Stratocaster" },
      body: { wood: "Alder" },
      neck: { wood: "Maple", fingerboard: "Maple", scale: '25.5"' },
    },
    modifications: [],
  },
]
