import { z } from "zod"

// ===== Timeline =====

export const timelineItemTypeSchema = z.enum([
  "twitter",
  "zenn",
  "qiita",
  "oss",
  "blog",
  "tech-blog",
  "release",
  "other",
])

export type TimelineItemType = z.infer<typeof timelineItemTypeSchema>

export const timelineItemSchema = z.object({
  id: z.string(),
  type: timelineItemTypeSchema,
  title: z.string(),
  description: z.optional(z.string()),
  url: z.string(),
  date: z.string(),
  imageUrl: z.optional(z.string()),
  siteName: z.optional(z.string()),
  showAsTweet: z.optional(z.boolean()),
})

export type TimelineItem = z.infer<typeof timelineItemSchema>

// ===== External API Responses =====

export const qiitaArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.string(),
  created_at: z.string(),
})

export const qiitaResponseSchema = z.array(qiitaArticleSchema)

export const zennArticleSchema = z.object({
  slug: z.string(),
  title: z.string(),
  path: z.string(),
  published_at: z.optional(z.string()),
  created_at: z.optional(z.string()),
})

export const zennResponseSchema = z.object({
  articles: z.array(zennArticleSchema),
})

// ===== Experience =====

export const experienceLinkSchema = z.object({
  url: z.string(),
  label: z.string(),
  type: z.enum(["website", "video", "github", "article", "other"]),
})

export type ExperienceLink = z.infer<typeof experienceLinkSchema>

export const experienceDetailSectionSchema = z.object({
  title: z.string(),
  items: z.array(z.string()),
})

export const experienceDetailSchema = z.object({
  paragraphs: z.array(z.string()),
  sections: z.optional(z.array(experienceDetailSectionSchema)),
  techTags: z.optional(z.array(z.string())),
  articles: z.optional(
    z.array(z.object({ url: z.string(), title: z.string() })),
  ),
  presentations: z.optional(
    z.array(z.object({ url: z.string(), title: z.string() })),
  ),
})

export type ExperienceDetail = z.infer<typeof experienceDetailSchema>

export const experienceItemSchema = z.object({
  id: z.string(),
  period: z.string(),
  title: z.string(),
  description: z.string(),
  color: z.string(),
  organization: z.string(),
  details: z.optional(experienceDetailSchema),
  links: z.optional(z.array(experienceLinkSchema)),
})

export type ExperienceItem = z.infer<typeof experienceItemSchema>

// ===== Project =====

export const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.optional(z.string()),
  link: z.optional(z.string()),
  tags: z.array(z.string()),
  articleTitle: z.optional(z.string()),
  articleUrl: z.optional(z.string()),
  serviceTitle: z.optional(z.string()),
  serviceUrl: z.optional(z.string()),
})

export type Project = z.infer<typeof projectSchema>

// ===== Tech Stack =====

export const techCategorySchema = z.object({
  category: z.string(),
  skills: z.array(z.string()),
})

export type TechCategory = z.infer<typeof techCategorySchema>

// ===== OG Data =====

// ogImage はスクレイパーが { url: string } を返すが、
// キャッシュされた旧フォーマット（文字列・配列）との後方互換性のため union 型を維持する。
// resolveOgImageUrl() で正規化して使用すること。
export const ogDataSchema = z.object({
  ogTitle: z.optional(z.string()),
  ogDescription: z.optional(z.string()),
  ogImage: z.optional(
    z.union([
      z.string(),
      z.object({ url: z.string() }),
      z.array(z.object({ url: z.string() })),
    ]),
  ),
  ogSiteName: z.optional(z.string()),
  success: z.boolean(),
})

export type OgData = z.infer<typeof ogDataSchema>

// ===== Instrument =====

// 昔の楽器は年や年月までしか分からないことが多いので精度を混在させる。
// 文字列比較で入手順に並ぶよう、ゼロ埋めの ISO 8601 形式に限定する。
const partialDateSchema = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, "YYYY, YYYY-MM, YYYY-MM-DD のいずれか")

const imageSchema = z.object({ src: z.string(), alt: z.string() })

const specValue = z.optional(z.string())

// 購入価格・入手先・シリアルは公開しない方針のため、項目自体を持たせない。
// データは GitHub と client bundle の両方に載るので、非表示では足りない。
export const instrumentSpecSchema = z.object({
  basic: z.optional(
    z.object({
      maker: specValue,
      model: specValue,
      year: specValue,
      country: specValue,
      strings: specValue,
    }),
  ),
  body: z.optional(
    z.object({ wood: specValue, finish: specValue, color: specValue }),
  ),
  neck: z.optional(
    z.object({
      wood: specValue,
      joint: specValue,
      shape: specValue,
      scale: specValue,
      fingerboard: specValue,
      radius: specValue,
      frets: specValue,
      nut: specValue,
    }),
  ),
  electronics: z.optional(
    z.object({
      pickups: z.optional(
        z.array(z.object({ position: z.string(), name: z.string() })),
      ),
      controls: specValue,
      preamp: specValue,
    }),
  ),
  hardware: z.optional(
    z.object({ bridge: specValue, tuners: specValue, pickguard: specValue }),
  ),
  strings: z.optional(z.object({ set: specValue })),
  weight: specValue,
  other: z.optional(
    z.array(z.object({ label: z.string(), value: z.string() })),
  ),
})

export type InstrumentSpec = z.infer<typeof instrumentSpecSchema>

export const modificationSchema = z.object({
  date: partialDateSchema,
  part: z.string(),
  before: z.string(),
  after: z.string(),
  note: z.optional(z.string()),
  images: z.optional(z.array(imageSchema)),
})

export type Modification = z.infer<typeof modificationSchema>

export const instrumentSchema = z.object({
  // view-transition-name と URL に使うため小文字英数とハイフンに限定する
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string(),
  kind: z.enum(["guitar", "bass"]),
  status: z.enum(["owned", "released"]),
  // 過去の楽器は入手日・売却日を思い出せないものが多く、推測の日付を載せないため任意にする
  acquiredOn: z.optional(partialDateSchema),
  releasedOn: z.optional(partialDateSchema),
  images: z.object({
    cutout: z.string(),
    // 壁のハンガーでネックを挟む位置。画像ごとにヘッドの長さが違うため、
    // 切り抜きの幅・高さに対する比率でナットの中心とネック幅を持つ
    hanger: z.optional(
      z.object({
        x: z.number().min(0).max(1),
        y: z.number().min(0).max(1),
        width: z.number().min(0).max(1),
      }),
    ),
    gallery: z.array(imageSchema),
  }),
  model: z.optional(z.string()),
  spec: instrumentSpecSchema,
  modifications: z.array(modificationSchema),
})

export type Instrument = z.infer<typeof instrumentSchema>
