import { Link } from "react-router"
import {
  sortByAcquired,
  viewTransitionName,
  wallLabel,
} from "~/lib/instruments"
import type { Instrument } from "~/lib/schemas"
import { cn } from "~/lib/utils"

// 全部まっすぐだと壁に貼った写真に見えるので、吊るした楽器らしく少しずつ傾ける。
// 乱数だと SSR とハイドレーションで値がずれるため並び順から決める
const tilts = ["-1.5deg", "1deg", "-0.5deg", "1.5deg", "-1deg", "0.5deg"]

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
      {sorted.map((instrument, index) => {
        const { hanger } = instrument.images
        return (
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
              {/* 壁掛けハンガー。アームの下端をヘッドの裏に潜らせ、ヘッドが掛かっているように見せる */}
              <span aria-hidden="true" className="flex flex-col items-center">
                <span className="h-3 w-7 rounded-sm bg-[#5a4330] shadow-[inset_0_-2px_0_rgba(0,0,0,0.35),0_2px_3px_rgba(0,0,0,0.5)] md:h-4 md:w-9" />
                <span className="-mb-4 h-6 w-1.5 rounded-b-sm bg-gradient-to-r from-gray-500 to-gray-400" />
              </span>
              <span className="relative">
                <img
                  src={instrument.images.cutout}
                  alt={instrument.name}
                  width={120}
                  height={400}
                  loading="lazy"
                  // 祖先の opacity は遷移中の画像に含まれないので、薄くするのは img 自身に付ける
                  className={cn(
                    // 影を右下へ大きく落とし、壁から浮いて吊られている距離感を出す
                    "relative z-10 h-40 w-auto rotate-(--tilt) drop-shadow-[10px_18px_10px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:rotate-0 motion-reduce:transition-none md:h-64",
                    instrument.status === "released" && "opacity-50",
                  )}
                  style={
                    {
                      viewTransitionName: viewTransitionName(instrument.slug),
                      "--tilt": tilts[index % tilts.length],
                      // ハンガーに掛かったナットを支点に揺れるので、そこから回す
                      transformOrigin: hanger
                        ? `${hanger.x * 100}% ${hanger.y * 100}%`
                        : "top",
                    } as React.CSSProperties
                  }
                />
                {/* 二股のアームの先端。壁側の部品なので楽器と一緒には傾けず、ヘッドが上に乗って見えるよう楽器の奥に置く */}
                {hanger &&
                  [
                    hanger.x - hanger.width / 2,
                    hanger.x + hanger.width / 2,
                  ].map((edge, side) => (
                    <span
                      key={edge}
                      aria-hidden="true"
                      className={cn(
                        "absolute h-3 w-1 -translate-y-1/4 rounded-full bg-gradient-to-r from-zinc-400 to-zinc-800 shadow-[1px_2px_2px_rgba(0,0,0,0.6)] md:h-4 md:w-1.5",
                        side === 0 && "-translate-x-full",
                      )}
                      style={{
                        left: `${edge * 100}%`,
                        top: `${hanger.y * 100}%`,
                      }}
                    />
                  ))}
              </span>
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
        )
      })}
    </ul>
  )
}
