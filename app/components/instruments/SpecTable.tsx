import { specRows } from "~/lib/instruments"
import type { InstrumentSpec } from "~/lib/schemas"

export default function SpecTable({ spec }: { spec: InstrumentSpec }) {
  const groups = specRows(spec)
  if (groups.length === 0) return null

  return (
    <section aria-labelledby="spec-heading">
      <h2 id="spec-heading" className="mb-4 text-xl font-bold text-gray-100">
        Spec
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {groups.map(({ group, rows }) => (
          <div key={group}>
            <h3 className="mb-2 text-sm font-semibold text-amber-200">
              {group}
            </h3>
            <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm">
              {rows.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="text-gray-400">{label}</dt>
                  <dd className="text-gray-200">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
