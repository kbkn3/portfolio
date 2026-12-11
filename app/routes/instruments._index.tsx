import { Link, useSearchParams } from "react-router"
import InstrumentWall from "~/components/instruments/InstrumentWall"
import { instruments } from "~/content/instruments"

const title = "Instruments | kbkn3's portfolio"
const description = "kbkn3 が所有している・所有していたギターとベースの記録"
const url = "https://kbkn3.com/instruments"

export function meta() {
  return [
    { title },
    { name: "description", content: description },
    // 個人の機材記録なので検索結果には出さない。リンクを知っている人だけが見る想定
    { name: "robots", content: "noindex" },
    { rel: "canonical", href: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:locale", content: "ja_JP" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:site", content: "@kbkn3" },
    { name: "twitter:creator", content: "@kbkn3" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ]
}

// 絞り込みを URL に持たせ、共有したリンクや戻る操作でも同じ表示になるようにする
const filters = [
  { label: "すべて", to: "/instruments", ownedOnly: false },
  { label: "所有中", to: "/instruments?status=owned", ownedOnly: true },
]

export default function InstrumentsPage() {
  const [searchParams] = useSearchParams()
  const ownedOnly = searchParams.get("status") === "owned"
  const owned = instruments.filter((i) => i.status === "owned")
  const shown = ownedOnly ? owned : instruments

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12 font-sans text-gray-300 md:px-10">
      <header className="mx-auto mb-8 max-w-6xl">
        <Link to="/" className="text-sm text-gray-400 hover:text-gray-200">
          ← kbkn3.com
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-100">Instruments</h1>
        <p className="mt-2 text-sm text-gray-400">
          所有している・所有していたギターとベースの記録
        </p>
      </header>
      <main className="mx-auto max-w-6xl">
        <nav aria-label="絞り込み" className="mb-4 flex gap-2 text-sm">
          {filters.map((filter) => (
            <Link
              key={filter.label}
              to={filter.to}
              replace
              preventScrollReset
              aria-current={filter.ownedOnly === ownedOnly ? "page" : undefined}
              className="rounded-full border border-gray-600 px-3 py-1 text-gray-300 hover:border-gray-400 aria-[current=page]:border-amber-300 aria-[current=page]:bg-amber-300 aria-[current=page]:text-gray-900"
            >
              {filter.label} (
              {filter.ownedOnly ? owned.length : instruments.length})
            </Link>
          ))}
        </nav>
        <InstrumentWall instruments={shown} />
      </main>
    </div>
  )
}
