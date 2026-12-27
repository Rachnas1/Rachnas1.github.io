import type { Bar, Visual } from "../content";

const A = "var(--series-a)";
const B = "var(--series-b)";

export default function ProjectVisual({ visual }: { visual: Visual }) {
  return (
    <figure className="m-0">
      <figcaption className="mb-5">
        <strong className="block text-lg leading-snug">{visual.title}</strong>
        {visual.note && <span className="text-[0.95rem] text-soft">{visual.note}</span>}
      </figcaption>
      {visual.kind === "difference" && <Difference bars={visual.bars} />}
      {visual.kind === "pairs" && <Pairs {...visual} />}
      {visual.kind === "flow" && (
        <ol className="grid">
          {visual.steps.map((s, i) => (
            <li key={s.name} className="relative pb-7 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-md bg-bg px-5 py-4">
                <strong>{s.name}</strong>
                <span className="text-[0.95rem] text-soft">{s.detail}</span>
              </div>
              {i < visual.steps.length - 1 && (
                <svg className="absolute bottom-1.5 left-8" width="14" height="16" viewBox="0 0 14 16" fill="none" stroke={A} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 1v13M2 9l5 5 5-5" /></svg>
              )}
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}

// Bars grow left (better) or right (worse) from the baseline.
function Difference({ bars }: { bars: Bar[] }) {
  const reach = Math.max(...bars.map((b) => Math.abs(b.value)));
  const zero = 68;
  const width = (v: number) => (Math.abs(v) / reach) * zero;
  return (
    <ul className="grid gap-5">
      {bars.map((b) => (
        <li key={b.label}>
          <div className="mb-1.5 flex justify-between gap-4 text-[0.95rem]"><span>{b.label}</span><strong className="whitespace-nowrap">{b.text}</strong></div>
          <div className="relative h-4">
            <span className="absolute -inset-y-1 w-px bg-soft" style={{ left: `${zero}%` }} />
            {b.value !== 0 && (
              <span
                className={`absolute inset-y-0 ${b.value < 0 ? "rounded-l" : "rounded-r"}`}
                style={{ width: `${width(b.value)}%`, left: `${b.value < 0 ? zero - width(b.value) : zero}%`, background: b.value < 0 ? A : B }}
              />
            )}
          </div>
        </li>
      ))}
      <li className="relative h-5 text-sm text-soft" aria-hidden="true">
        <span className="absolute left-0">Better</span>
        <span className="absolute -translate-x-1/2" style={{ left: `${zero}%` }}>Baseline</span>
        <span className="absolute right-0">Worse</span>
      </li>
    </ul>
  );
}

function Pairs({ series, groups }: Extract<Visual, { kind: "pairs" }>) {
  return (
    <div>
      <ul className="mb-6 flex flex-wrap gap-x-6 gap-y-1 text-[0.95rem]">
        {series.map((s, i) => (
          <li key={s} className="flex items-center gap-2"><span className="size-3 rounded-sm" style={{ background: i ? B : A }} />{s}</li>
        ))}
      </ul>
      <ul className="grid gap-7">
        {groups.map((g) => (
          <li key={g.label}>
            <span className="mb-2 block font-semibold">{g.label}</span>
            {g.values.map((v, i) => (
              <div key={series[i]} className="mb-1.5 grid grid-cols-[1fr_3.4rem] items-center gap-3">
                <span className="h-5 rounded-r" style={{ width: `${v * 100}%`, background: i ? B : A }} />
                <span className="text-right"><span className="sr-only">{series[i]}: </span>{v.toFixed(3)}</span>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}
