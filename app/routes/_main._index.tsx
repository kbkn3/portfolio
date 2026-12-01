import type { Route } from "@/app/routes/+types/_main._index"
import { data } from "react-router"
import { TimelineSection } from "~/components/home"
import { getTimelineItems } from "~/lib/timeline-data"

export function meta() {
  return [
    // ページ固有の情報
    { title: "Timeline | kbkn3's portfolio" },
    { name: "description", content: "kbkn3's timeline" },
    { rel: "canonical", href: "https://kbkn3.com" },

    // OG情報
    { property: "og:title", content: "Timeline | kbkn3's portfolio" },
    { property: "og:description", content: "kbkn3's timeline" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://kbkn3.com" },
    { property: "og:locale", content: "ja_JP" },
    {
      property: "og:image",
      content:
        "https://ogp-image-creator.ken0421wabu.workers.dev/portfolio?title=TIMELINE",
    },
    { property: "og:image:alt", content: "kbkn3's timeline thumbnail" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },

    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:domain", content: "kbkn3.com" },
    { name: "twitter:site", content: "@kbkn3" },
    { name: "twitter:creator", content: "@kbkn3" },
    { name: "twitter:title", content: "Timeline | kbkn3's portfolio" },
    { name: "twitter:description", content: "kbkn3's timeline" },
    {
      name: "twitter:image",
      content:
        "https://ogp-image-creator.ken0421wabu.workers.dev/portfolio?title=TIMELINE",
    },
    { name: "twitter:image:alt", content: "kbkn3's timeline thumbnail" },
  ]
}

export function headers({ loaderHeaders }: Route.HeadersArgs) {
  return loaderHeaders
}

export async function loader({ context }: Route.LoaderArgs) {
  const waitUntil = context?.cloudflare?.ctx?.waitUntil?.bind(
    context.cloudflare.ctx,
  )

  try {
    // タイムラインデータを取得
    const timelineItems = await getTimelineItems(waitUntil)

    // 日付の新しい順にソート
    const sortedItems = timelineItems.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    )

    // 先読みしたデータをクリック時にも再利用できる短いブラウザキャッシュ。
    return data(
      { timelineItems: sortedItems, error: undefined },
      { headers: { "Cache-Control": "private, max-age=10" } },
    )
  } catch (error) {
    console.error("Failed to load timeline data:", error)
    return data(
      {
        error: "タイムラインデータの取得に失敗しました",
        timelineItems: [],
      },
      { headers: { "Cache-Control": "no-store" } },
    )
  }
}

export default function TimelinePage({ loaderData }: Route.ComponentProps) {
  const { timelineItems, error } = loaderData

  return (
    <div className="w-full">
      <TimelineSection timelineItems={timelineItems} error={error} />
    </div>
  )
}
