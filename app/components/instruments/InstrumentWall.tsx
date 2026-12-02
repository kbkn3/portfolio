import { Link } from "react-router"
import {
  sortByAcquired,
  viewTransitionName,
  wallLabel,
} from "~/lib/instruments"
import type { Instrument } from "~/lib/schemas"
import { cn } from "~/lib/utils"

export default function InstrumentWall({
  instruments,
}: {
  instruments: Instrument[]
}) {
  const sorted = sortByAcquired(instruments)
  // PC では1段8本までに収め、超えたら2段に分ける。スマホでは1段の横スクロールにして「壁」の見え方を残す
  const columns =
    sorted.length <= 8 ? sorted.length : Math.ceil(sorted.length / 2)

  return (
    <ul
      className="instrument-wall flex snap-x gap-6 overflow-x-auto rounded-lg px-6 py-8 md:grid md:grid-cols-[repeat(var(--columns),minmax(0,1fr))] md:gap-y-12 md:overflow-visible"
      style={{ "--columns": columns } as React.CSSProperties}
    >
      {sorted.map((instrument) => (
        <li
          key={instrument.slug}
          className={cn(
            "flex shrink-0 snap-center flex-col items-center",
            instrument.status === "released" && "opacity-50",
          )}
        >
          <Link
            to={`/instruments/${instrument.slug}`}
            viewTransition
            prefetch="intent"
            className="group flex flex-col items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            <span
              aria-hidden="true"
              className="mb-1 size-2 rounded-full bg-gray-400"
            />
            <img
              src={instrument.images.cutout}
              alt={instrument.name}
              width={120}
              height={400}
              loading="lazy"
              className="h-64 w-auto origin-top drop-shadow-[6px_10px_8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:rotate-2 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
              style={{
                viewTransitionName: viewTransitionName(instrument.slug),
              }}
            />
            <span className="mt-3 -rotate-2 bg-amber-100 px-2 py-0.5 text-center text-xs text-gray-800 shadow">
              <span className="block font-medium">{instrument.name}</span>
              <span className="block">{wallLabel(instrument)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
