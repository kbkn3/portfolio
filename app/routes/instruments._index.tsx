import { Link } from "react-router"
import InstrumentWall from "~/components/instruments/InstrumentWall"
import { instruments } from "~/content/instruments"

const title = "Instruments | kbkn3's portfolio"
const description = "kbkn3 が所有している・所有していたギターとベースの記録"
const url = "https://kbkn3.com/instruments"

export function meta() {
  return [
    { title },
    { name: "description", content: description },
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

export default function InstrumentsPage() {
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
        <InstrumentWall instruments={instruments} />
      </main>
    </div>
  )
}
