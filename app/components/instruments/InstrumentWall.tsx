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
  // PC では1段8本までにして段を増やす。スマホは横スクロールだと1画面に1本半しか見えないため3列で折り返す
  const columns = Math.min(sorted.length, 8)

  return (
    <ul
      className="instrument-wall grid grid-cols-3 gap-x-3 gap-y-8 rounded-lg px-3 py-6 md:grid-cols-[repeat(var(--columns),minmax(0,1fr))] md:gap-x-6 md:gap-y-12 md:px-6 md:py-8"
      style={{ "--columns": columns } as React.CSSProperties}
    >
      {sorted.map((instrument) => (
        <li
          key={instrument.slug}
          className="flex min-w-0 flex-col items-center"
        >
          <Link
            to={`/instruments/${instrument.slug}`}
            viewTransition
            prefetch="intent"
            state={{ fromWall: true }}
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
              // 祖先の opacity は遷移中の画像に含まれないので、薄くするのは img 自身に付ける
              className={cn(
                "h-40 w-auto origin-top md:h-64 drop-shadow-[6px_10px_8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:rotate-2 motion-reduce:transition-none motion-reduce:group-hover:rotate-0",
                instrument.status === "released" && "opacity-50",
              )}
              style={{
                viewTransitionName: viewTransitionName(instrument.slug),
              }}
            />
            <span
              className={cn(
                "mt-3 max-w-full -rotate-2 break-words bg-amber-100 px-1.5 py-0.5 text-center text-[11px] leading-snug text-gray-800 shadow md:px-2 md:text-xs",
                instrument.status === "released" && "opacity-50",
              )}
            >
              <span className="block font-medium">{instrument.name}</span>
              <span className="block">{wallLabel(instrument)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
