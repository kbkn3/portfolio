import { useEffect, useRef, useState } from "react"
import { viewTransitionName } from "~/lib/instruments"
import type { Instrument } from "~/lib/schemas"
import { cn } from "~/lib/utils"

export default function InstrumentHero({
  instrument,
}: {
  instrument: Instrument
}) {
  const [elementDefined, setElementDefined] = useState(false)
  const [modelLoaded, setModelLoaded] = useState(false)
  const viewerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!instrument.model) return
    let cancelled = false
    // model-viewer はモジュール評価時に window を参照するので SSR では読めない。
    // また一覧や他ページのバンドルに three を混ぜないため、ここで動的 import する
    import("~/lib/model-viewer.client")
      .then(() => {
        if (!cancelled) setElementDefined(true)
      })
      .catch(() => {
        // 読み込めなければ写真のまま見せれば十分なので握りつぶす
      })
    return () => {
      cancelled = true
    }
  }, [instrument.model])

  useEffect(() => {
    const viewer = viewerRef.current
    if (!elementDefined || !viewer) return
    // error 時は何もしない。modelLoaded が false のまま写真が残る
    const onLoad = () => setModelLoaded(true)
    viewer.addEventListener("load", onLoad)
    return () => viewer.removeEventListener("load", onLoad)
  }, [elementDefined])

  return (
    <div className="instrument-wall relative flex h-[28rem] items-center justify-center overflow-hidden rounded-lg">
      <img
        src={instrument.images.cutout}
        alt={instrument.name}
        width={120}
        height={400}
        className={cn(
          "h-96 w-auto drop-shadow-[6px_10px_8px_rgba(0,0,0,0.6)] transition-opacity duration-500 motion-reduce:transition-none",
          modelLoaded && "opacity-0",
        )}
        // 3D 表示後は写真が透明なので、戻るときに見えている 3D 側を遷移の対象にする
        style={{
          viewTransitionName: modelLoaded
            ? undefined
            : viewTransitionName(instrument.slug),
        }}
      />
      {instrument.model && elementDefined && (
        <model-viewer
          ref={viewerRef}
          src={instrument.model}
          alt={`${instrument.name} の3Dモデル`}
          camera-controls
          interaction-prompt="none"
          shadow-intensity="1"
          className={cn(
            "absolute inset-0 size-full transition-opacity duration-500 motion-reduce:transition-none",
            // 読み込み完了までは透明かつ操作を受けないようにして、写真の上に見えない操作領域を作らない
            modelLoaded ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          style={{
            backgroundColor: "transparent",
            viewTransitionName: modelLoaded
              ? viewTransitionName(instrument.slug)
              : undefined,
          }}
        />
      )}
    </div>
  )
}
