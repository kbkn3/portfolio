import { Link, useLocation, useNavigate } from "react-router"
import InstrumentHero from "~/components/instruments/InstrumentHero"
import ModificationLog from "~/components/instruments/ModificationLog"
import SpecTable from "~/components/instruments/SpecTable"
import { instruments } from "~/content/instruments"
import { findInstrument, wallLabel } from "~/lib/instruments"
import type { Route } from "./+types/instruments.$slug"

export function loader({ params }: Route.LoaderArgs) {
  const instrument = findInstrument(instruments, params.slug)
  if (!instrument) {
    throw new Response(null, { status: 404, statusText: "Not Found" })
  }
  return { instrument }
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: "Not Found | kbkn3's portfolio" }]
  const { instrument } = data
  const title = `${instrument.name} | Instruments | kbkn3's portfolio`
  const description = `${instrument.name} のスペックと改造履歴`
  const url = `https://kbkn3.com/instruments/${instrument.slug}`
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "noindex" },
    { rel: "canonical", href: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "article" },
    { property: "og:url", content: url },
    { property: "og:locale", content: "ja_JP" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:site", content: "@kbkn3" },
    { name: "twitter:creator", content: "@kbkn3" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ]
}

export default function InstrumentPage({ loaderData }: Route.ComponentProps) {
  const { instrument } = loaderData
  const location = useLocation()
  const navigate = useNavigate()
  // 壁から来たときは履歴を戻る。新しく push すると一覧のスクロール位置が先頭に戻り、
  // 逆向きの遷移も画面外の元の位置へ飛んでしまう
  const cameFromWall = location.state?.fromWall === true

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-12 font-sans text-gray-300 md:px-10">
      <header className="mx-auto mb-6 max-w-5xl">
        <Link
          to="/instruments"
          viewTransition
          onClick={(event) => {
            if (!cameFromWall) return
            event.preventDefault()
            navigate(-1)
          }}
          className="text-sm text-gray-400 hover:text-gray-200"
        >
          ← Instruments
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-100">
          {instrument.name}
        </h1>
        <p className="mt-1 text-sm text-gray-400">{wallLabel(instrument)}</p>
      </header>
      <main className="mx-auto max-w-5xl space-y-12">
        <InstrumentHero key={instrument.slug} instrument={instrument} />
        {instrument.images.gallery.length > 0 && (
          <section aria-label="写真">
            <div className="flex snap-x gap-4 overflow-x-auto">
              {instrument.images.gallery.map((image) => (
                <img
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-64 shrink-0 snap-start rounded-md object-cover"
                />
              ))}
            </div>
          </section>
        )}
        <SpecTable spec={instrument.spec} />
        <ModificationLog modifications={instrument.modifications} />
      </main>
    </div>
  )
}
