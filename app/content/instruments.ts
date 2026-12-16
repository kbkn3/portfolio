import type { Instrument } from "~/lib/schemas"

// guitar/inventory.json（Git 管理外）から変換した。inventory の notes・standardSpec・
// unconfirmed は調査メモや型番の標準仕様で個体の事実ではないため載せない
export const instruments: Instrument[] = [
  {
    slug: "grover-jackson-fu-ig-37",
    name: "Grover Jackson FU.IG-37",
    kind: "guitar",
    status: "released",
    acquiredOn: "2014",
    releasedOn: "2017-08-01",
    images: {
      cutout: "/instruments/grover-jackson-fu-ig-37/cutout.webp",
      hanger: { x: 0.475, y: 0.133, width: 0.181 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Grover Jackson",
        model: "FU.IG-37",
      },
      body: {
        wood: "Poplar",
      },
      neck: {
        wood: "Maple、ボルトオン",
        fingerboard: "Rosewood",
        scale: "628mm",
        frets: "24",
      },
      hardware: {
        bridge: "SY-100G",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Grover Jackson FH-100F / FH-100（商品説明表記）",
          },
        ],
        controls: "1 Volume / 1 Tone / 3-way Lever Switch",
      },
    },
    modifications: [],
  },
  {
    slug: "greco-eg-500c",
    name: "Greco EG-500C Super Power Custom",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2011",
    images: {
      cutout: "/instruments/greco-eg-500c/cutout.webp",
      hanger: { x: 0.501, y: 0.13, width: 0.161 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Greco",
        model: "EG-500C",
        year: "1981年（7月製造と推定）",
        country: "日本・富士弦製（資料による推定）",
      },
      body: {
        color: "Sunburst",
      },
      neck: {
        fingerboard: "Rosewood",
        frets: "22",
        scale: "628mm（資料記載）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "ハムバッカー2基。型番・交換歴は未確認",
          },
        ],
        controls: "2 Volume / 2 Tone / 3-way",
      },
      other: [
        {
          label: "シリーズ",
          value: "Super Power Custom",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "black-les-paul-custom",
    name: "Greco EGC68-50",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2015",
    images: {
      cutout: "/instruments/black-les-paul-custom/cutout.webp",
      hanger: { x: 0.497, y: 0.124, width: 0.154 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Greco",
        model: "EGC68-50",
        year: "1982年（7月製造と推定）",
      },
      body: {
        color: "Black / Gold hardware",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "SCREAM’IN 1982",
          },
        ],
        controls: "2 Volume / 2 Tone / 3-way（資料記載）",
      },
      other: [
        {
          label: "シリーズ",
          value: "Super Real Custom表記・Mint Collection移行期（資料による）",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "blue-jazz-bass",
    name: "BUSKER’S Jazz Bass",
    kind: "bass",
    status: "owned",
    acquiredOn: "2015",
    images: {
      cutout: "/instruments/blue-jazz-bass/cutout.webp",
      hanger: { x: 0.481, y: 0.169, width: 0.136 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "BUSKER’S",
        model: "BJB（旧モデル）",
        strings: "4",
      },
      body: {
        color: "Blue / White pickguard（LPB候補）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Jタイプ2基",
          },
        ],
      },
    },
    modifications: [],
  },
  {
    slug: "black-telecaster-deluxe",
    name: "Fender Japan Telecaster Custom TC72TS",
    kind: "guitar",
    status: "released",
    acquiredOn: "2014",
    releasedOn: "2020",
    images: {
      cutout: "/instruments/black-telecaster-deluxe/cutout.webp",
      hanger: { x: 0.472, y: 0.147, width: 0.187 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Fender Japan",
        model: "Telecaster Custom TC72TS",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Neck: カバード・ハムバッカー形状 / Bridge: シングルコイル",
          },
        ],
        controls: "3ノブ / ボディ下側のトグルスイッチ",
      },
      body: {
        color: "Black / White pearl pickguard（写真で確認）",
      },
      hardware: {
        bridge: "6連独立サドル（写真で確認）",
      },
    },
    modifications: [],
  },
  {
    slug: "sunburst-offset",
    name: "Fender Jazzmaster",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2014",
    images: {
      cutout: "/instruments/sunburst-offset/cutout.webp",
      hanger: { x: 0.484, y: 0.147, width: 0.155 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Fender",
        model: "Jazzmaster（JM66系候補）",
        country: "日本",
        strings: "6",
      },
      body: {
        color: "Sunburst",
      },
      neck: {
        frets: "21（追加写真で確認）",
        joint: "4点ボルトオン（写真で確認）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "momose製P90",
          },
        ],
        controls:
          "メイン2ノブ / 3-way / プリセット切替とローラーノブ（写真で確認）",
      },
      hardware: {
        bridge: "6連サドル / Floating Tremolo型（写真で確認）",
      },
    },
    modifications: [
      {
        date: "2014",
        part: "PU",
        before: "純正",
        after: "momose製P90",
      },
    ],
  },
  {
    slug: "freedom-dinky-st",
    name: "Freedom Custom Guitar Research RYK-01（オーダー品）",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2017",
    images: {
      cutout: "/instruments/freedom-dinky-st/cutout.webp",
      hanger: { x: 0.481, y: 0.139, width: 0.164 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Freedom Custom Guitar Research",
        model: "RYK-01",
        strings: "6",
      },
      body: {
        color: "赤い杢目（写真で確認、正式色名未確認）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "VooDoo / HSH（当時の販売画面記載。各PUの型番は不明）",
          },
        ],
        controls: "2ノブ / レバースイッチ（写真で確認、配線機能未確認）",
      },
      hardware: {
        bridge: "6連サドルのトレモロ（写真で確認、製品名未確認）",
      },
      other: [
        {
          label: "オーダー",
          value: "Custom order（中古で入手）",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "black-telecaster-thinline",
    name: "momose Nuages",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2024",
    images: {
      cutout: "/instruments/black-telecaster-thinline/cutout.webp",
      hanger: { x: 0.488, y: 0.139, width: 0.173 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "momose",
        model: "Nuages",
        strings: "6",
      },
      body: {
        color: "Black / べっこう柄PG（写真で確認）",
        wood: "fホール付きThinline型。材と内部構造は未確認",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Telecaster型シングルコイル2基（写真で確認、製品名未確認）",
          },
        ],
        controls: "2ノブ / レバースイッチ（写真で確認）",
      },
      hardware: {
        bridge: "Telecaster型3サドル（写真で確認、製品名未確認）",
      },
    },
    modifications: [],
  },
  {
    slug: "black-les-paul-junior",
    name: "Greco EJR-82",
    kind: "guitar",
    status: "released",
    acquiredOn: "2025",
    releasedOn: "2026-12-12",
    images: {
      cutout: "/instruments/black-les-paul-junior/cutout.webp",
      hanger: { x: 0.496, y: 0.136, width: 0.166 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Greco",
        model: "EJR-82",
      },
      body: {
        color: "Black（写真で確認、正式色名未照合）",
      },
    },
    modifications: [],
  },
  {
    slug: "blue-hsh-strat",
    name: "Freedom Custom Guitar Research C.S. EZa 24F",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2026-04-14",
    images: {
      cutout: "/instruments/blue-hsh-strat/cutout.webp",
      hanger: { x: 0.482, y: 0.158, width: 0.174 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Freedom Custom Guitar Research",
        model: "C.S. EZa 24F",
        year: "2026",
      },
      body: {
        wood: "Alder 2pc",
        finish: "Poly（保証書記載）",
      },
      neck: {
        wood: "Maple、25インチスケール",
        shape: "FCGR U",
        fingerboard: "Indian Rosewood、280R",
        nut: "Silicone Oiled Bone",
        frets: "FCGR Eternal Fret 019WARM / 24F",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Neck: Hybrid HB Type II 10.2F / Middle: WTA-ST02 / Bridge: Hybrid HB Type II 10.9R",
          },
        ],
      },
      weight: "3.43kg（保証書記載）",
    },
    modifications: [],
  },
  {
    slug: "greco-jazz-bass",
    name: "Greco Jazz Bass",
    kind: "bass",
    status: "released",
    acquiredOn: "2026-05-06",
    releasedOn: "2026-07-30",
    images: {
      cutout: "/instruments/greco-jazz-bass/cutout.webp",
      hanger: { x: 0.484, y: 0.173, width: 0.136 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Greco",
        model: "Jazz Bass（JB-500という申告は再照合が必要）",
        strings: "4",
      },
      body: {
        color: "Black / White pickguard",
      },
      neck: {
        fingerboard:
          "濃色指板・白いブロックインレイ・バインディング（写真で確認。樹種未確定）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "DiMarzioに交換との説明。クリーム色、各PUが2列ポールピース（写真）。製品名は未確認",
          },
        ],
        controls: "3ノブ。ノブは交換品との説明",
      },
    },
    modifications: [],
  },
  {
    slug: "legend-custom-jazz-bass",
    name: "Legend カスタムJazz Bass",
    kind: "bass",
    status: "owned",
    acquiredOn: "2026",
    images: {
      cutout: "/instruments/legend-custom-jazz-bass/cutout.webp",
      hanger: { x: 0.467, y: 0.148, width: 0.121 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Legend",
        model: "Jazz Bassタイプ",
        strings: "4",
      },
      body: {
        color: "Black",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Seymour Duncan SJB-1",
          },
        ],
      },
      hardware: {
        tuners: "GOTOH（FB30/L4は元の説明でも記憶に基づく候補）",
        bridge: "OMEGA（BADASS IIタイプ）",
      },
      neck: {
        nut: "交換済み。材と製品名は不明",
      },
      other: [
        {
          label: "電装パーツ",
          value: "CTS pots / Orange Drop capacitor / SWITCHCRAFT jack",
        },
        {
          label: "ネックプレート",
          value: "Freedom Custom Guitar Research Tone Shift Plate SP-JP-03",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "hex-b365",
    name: "HEX Guitars B365 Transparent Brown Burst",
    kind: "bass",
    status: "released",
    acquiredOn: "2026",
    releasedOn: "2026",
    images: {
      cutout: "/instruments/hex-b365/cutout.webp",
      hanger: { x: 0.46, y: 0.162, width: 0.153 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "HEX Guitars",
        model: "B365",
        strings: "5",
      },
      body: {
        color: "Transparent Brown Burst",
      },
    },
    modifications: [],
  },
  {
    slug: "greco-sg",
    name: "Greco SG",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2026",
    images: {
      cutout: "/instruments/greco-sg/cutout.webp",
      hanger: { x: 0.497, y: 0.138, width: 0.166 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Greco",
        model: "SG-300 / SG-360系（候補）",
        strings: "6",
      },
      body: {
        color: "赤茶色 / 大型の黒いPG",
      },
      neck: {
        joint: "4点ボルトオン",
        fingerboard: "濃色・白いブロックインレイとバインディング（写真）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Greco刻印入りカバードPU2基。外観はHH型、コイル構造は未確認",
          },
        ],
        controls: "4ノブ / トグルスイッチ（写真、機能未確認）",
      },
      hardware: {
        bridge: "Tune-o-matic型 / Stop tailpiece（写真、交換歴未確認）",
      },
    },
    modifications: [],
  },
  {
    slug: "sadowsky-rv5-24-tpp",
    name: "Sadowsky Metroline RV5-24 TPP",
    kind: "bass",
    status: "owned",
    acquiredOn: "2026",
    images: {
      cutout: "/instruments/sadowsky-rv5-24-tpp/cutout.webp",
      hanger: { x: 0.453, y: 0.155, width: 0.178 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Sadowsky",
        model: "Metroline RV5-24",
        country: "日本",
        strings: "5",
      },
      body: {
        color: "TPP（シースルーパープル）",
        wood: "Alder",
      },
      neck: {
        wood: "Maple",
        fingerboard: "Morado",
        frets: "24",
        scale: "ロングスケール（詳細値の記載なし）",
        joint: "ボルトオン",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Sadowsky Split J",
          },
        ],
        preamp: "Sadowsky Preamp",
        controls:
          "Master Volume / Pickup Pan / Passive Roll Off Tone（Pullでプリアンプをバイパス） / Treble & Bass",
      },
      weight: "4.02kg",
      other: [
        {
          label: "ハードウェア",
          value: "Chrome",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "jackson-seven-string",
    name: "Jackson JS22-7 DKA HT Satin Black（型番候補）",
    kind: "guitar",
    status: "released",
    acquiredOn: "2025",
    releasedOn: "2026",
    images: {
      cutout: "/instruments/jackson-seven-string/cutout.webp",
      hanger: { x: 0.501, y: 0.176, width: 0.197 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Jackson",
        model: "JS22-7 DKA HT",
        strings: "7",
      },
      body: {
        color: "Black",
      },
      neck: {
        frets: "24",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Bridge: Schecter active pickupへ交換との説明。製品名とNeck側は未確認",
          },
        ],
      },
      other: [
        {
          label: "改造",
          value:
            "PU搭載用のザグリ加工、入手時は配線未完成。以後の完成状態は未確認",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "gfc-gnrf7-300",
    name: "gfc GNRF7-300 Satin CB",
    kind: "guitar",
    status: "released",
    acquiredOn: "2025-05-11",
    releasedOn: "2026-01-03",
    images: {
      cutout: "/instruments/gfc-gnrf7-300/cutout.webp",
      hanger: { x: 0.492, y: 0.132, width: 0.177 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "gfc",
        model: "GNRF7-300",
        strings: "7",
      },
      body: {
        color: "Satin CB",
      },
    },
    modifications: [],
  },
  {
    slug: "cooder-cg-241",
    name: "Cooder by TAKAMINE CG-241 カスタム",
    kind: "guitar",
    status: "released",
    acquiredOn: "2025-02-22",
    releasedOn: "2026-01-03",
    images: {
      cutout: "/instruments/cooder-cg-241/cutout.webp",
      hanger: { x: 0.499, y: 0.158, width: 0.198 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Cooder by TAKAMINE",
        model: "CG-241 Custom",
        strings: "6 / Nylon",
      },
      body: {
        wood: "Spruce top / Sapele back & sides（当該個体の商品説明。単板か合板か不明）",
      },
      neck: {
        wood: "Nato（当該個体の商品説明）",
        fingerboard: "Rosewood（当該個体の商品説明）",
        scale: "592mm（当該個体の商品説明）",
      },
      electronics: {
        preamp: "EQ7545R / 1 Volume / 4-band EQ / 9V（カスタム個体の装備）",
      },
      other: [
        {
          label: "全長",
          value: "900mm（当該個体の商品説明）",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "yamaha-pacifica611",
    name: "YAMAHA PACIFICA611VFM TBL（後藤ひとり風カスタム）",
    kind: "guitar",
    status: "released",
    acquiredOn: "2025-12-27",
    releasedOn: "2026-04-14",
    images: {
      cutout: "/instruments/yamaha-pacifica611/cutout.webp",
      hanger: { x: 0.498, y: 0.168, width: 0.151 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "YAMAHA",
        model: "PACIFICA611VFM TBL（売却時タイトル）",
        strings: "6",
      },
      body: {
        color: "Translucent Black（TBL）",
      },
      other: [
        {
          label: "改造",
          value:
            "前所有者によるエスカッション加工 / GOTOHトレモロアームへの変更との説明",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "diamond-standard-bass",
    name: "Diamond STANDARD BASS",
    kind: "bass",
    status: "owned",
    acquiredOn: "2026-11-29",
    images: {
      cutout: "/instruments/diamond-standard-bass/cutout.webp",
      hanger: { x: 0.492, y: 0.167, width: 0.147 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Diamond",
        model: "STANDARD BASS（ヘッド表記）",
        strings: "4",
      },
      body: {
        color: "White系ボディ / Pink pickguard",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Precision Bass型スプリットPU",
          },
        ],
      },
    },
    modifications: [],
  },
  {
    slug: "sadowsky-sunburst",
    name: "Sadowsky MetroExpress MX21 HP5 TBT/R",
    kind: "bass",
    status: "released",
    acquiredOn: "2026",
    releasedOn: "2026",
    images: {
      cutout: "/instruments/sadowsky-sunburst/cutout.webp",
      hanger: { x: 0.466, y: 0.16, width: 0.191 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "Sadowsky",
        model: "MetroExpress MX21 HP5 TBT/R",
        strings: "5",
      },
      body: {
        color: "TBT（サンバースト）",
        wood: "Okoume",
      },
      neck: {
        wood: "Roasted Maple、サテン仕上げ",
        fingerboard: "Morado、12インチR",
        scale: "34インチ（864mm）",
        joint: "ボルトオン",
        nut: "Sadowsky Just-A-Nut III、幅47.6mm",
        frets: "21、Nickel Silver（幅2.4mm／高さ1.3mm）",
      },
      electronics: {
        pickups: [
          {
            position: "",
            name: "Passive Sadowsky P-Style / Passive hum-cancelling stacked J-Style（60s位置）",
          },
        ],
        preamp: "Sadowsky Active 2-Way",
        controls:
          "Volume / Balance / Treble / Bass（BassノブのPush/Pullでプリアンプをバイパス）",
      },
      hardware: {
        tuners: "Sadowsky Light open gear",
        bridge: "Sadowsky quick string release",
      },
      weight: "4.325kg",
      other: [
        {
          label: "ハードウェア",
          value: "Chrome",
        },
        {
          label: "標準弦",
          value: "Stainless Steel .045–.135",
        },
      ],
    },
    modifications: [],
  },
  {
    slug: "guild-surfliner-reference",
    name: "GUILD SURFLINER DELUXE Black Metallic",
    kind: "guitar",
    status: "released",
    acquiredOn: "2025",
    releasedOn: "2026-12-12",
    images: {
      cutout: "/instruments/guild-surfliner-reference/cutout.webp",
      hanger: { x: 0.487, y: 0.15, width: 0.139 },
      gallery: [],
    },
    spec: {
      basic: {
        maker: "GUILD",
        model: "Surfliner Deluxe",
      },
      body: {
        color: "Black Metallic",
      },
    },
    modifications: [],
  },
  {
    slug: "epiphone-es-336",
    name: "Epiphone ES-336",
    kind: "guitar",
    status: "owned",
    acquiredOn: "2020",
    images: {
      cutout: "/instruments/no-image.svg",
      hanger: { x: 0.5, y: 0.16, width: 0.1 },
      gallery: [],
    },
    spec: { basic: { maker: "Epiphone", model: "ES-336" } },
    modifications: [],
  },
  {
    slug: "mavis-strat-type",
    name: "Mavis ストラトタイプ",
    kind: "guitar",
    status: "released",
    acquiredOn: "2011",
    images: {
      cutout: "/instruments/no-image.svg",
      hanger: { x: 0.5, y: 0.16, width: 0.1 },
      gallery: [],
    },
    spec: { basic: { maker: "Mavis", model: "ストラトタイプ" } },
    modifications: [],
  },
]
