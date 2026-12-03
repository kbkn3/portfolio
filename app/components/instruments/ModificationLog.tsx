import type { Modification } from "~/lib/schemas"

export default function ModificationLog({
  modifications,
}: {
  modifications: Modification[]
}) {
  if (modifications.length === 0) return null

  // 日付は ISO 8601 の前方一致形式なので文字列比較で新しい順に並ぶ
  const sorted = [...modifications].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0,
  )

  return (
    <section aria-labelledby="modifications-heading">
      <h2
        id="modifications-heading"
        className="mb-4 text-xl font-bold text-gray-100"
      >
        改造履歴
      </h2>
      <ol className="space-y-6 border-l border-gray-700 pl-6">
        {sorted.map((modification) => (
          <li
            key={`${modification.date}-${modification.part}`}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[29px] size-2.5 rounded-full bg-amber-300"
            />
            <time
              dateTime={modification.date}
              className="text-xs text-gray-400"
            >
              {modification.date}
            </time>
            <p className="mt-1 font-medium text-gray-100">
              {modification.part}
            </p>
            <p className="mt-1 text-sm text-gray-300">
              <span className="text-gray-400">{modification.before}</span>
              <span aria-label="から"> → </span>
              <span>{modification.after}</span>
            </p>
            {modification.note && (
              <p className="mt-1 text-sm text-gray-400">{modification.note}</p>
            )}
            {modification.images && modification.images.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {modification.images.map((image) => (
                  <img
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-32 rounded-md object-cover"
                  />
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
