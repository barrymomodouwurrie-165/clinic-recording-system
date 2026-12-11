import { useState } from "react";

const WIDTH = 300;
const HEIGHT = 96;
const PAD_LEFT = 10;
const PAD_RIGHT = 62;
const PAD_Y = 12;

export default function VitalTrend({ label, unit, dates, series, format }) {
  const [hovered, setHovered] = useState(null);
  const count = dates.length;
  const last = count - 1;

  if (count === 0) {
    return (
      <div className="flex flex-col gap-1 rounded-xl border border-line-soft p-4">
        <span className="text-base font-semibold text-muted">{label}</span>
        <span className="text-[15px] text-muted">No readings yet</span>
      </div>
    );
  }

  const all = series.flatMap((s) => s.values);
  const low = Math.min(...all);
  const high = Math.max(...all);
  const spread = high - low || 1;
  const x = (i) => (count === 1 ? (PAD_LEFT + WIDTH - PAD_RIGHT) / 2 : PAD_LEFT + (i * (WIDTH - PAD_LEFT - PAD_RIGHT)) / last);
  const y = (v) => PAD_Y + ((high - v) * (HEIGHT - PAD_Y * 2)) / spread;
  const step = count === 1 ? WIDTH : (WIDTH - PAD_LEFT - PAD_RIGHT) / last;

  const latest = format(series.map((s) => s.values[last]));
  const change =
    count > 1 ? series.map((s) => s.values[last] - s.values[last - 1]) : null;
  const changeText = change
    ? `${change.map((c) => (c > 0 ? `+${c}` : `${c}`)).join(" / ")} since ${dates[last - 1]}`
    : "Only one reading so far";

  const shown = hovered;

  return (
    <div className="flex flex-col gap-2 rounded-xl border border-line-soft p-4">
      <span className="text-base font-semibold text-muted">{label}</span>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <strong className="text-[28px] leading-none">{latest}</strong>
        <span className="text-[15px] text-muted">{unit}</span>
      </div>
      <span className="text-sm text-muted">{changeText}</span>

      {series.length > 1 && (
        <div className="flex flex-wrap gap-4 text-sm text-ink">
          {series.map((s) => (
            <span key={s.name} className="flex items-center gap-1.5">
              <span className="h-0.5 w-4 rounded-full" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      )}

      <div className="relative">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="block h-24 w-full overflow-visible"
          role="img"
          aria-label={`${label} trend: ${dates.map((d, i) => `${d} ${format(series.map((s) => s.values[i]))}`).join(", ")}`}
          onMouseLeave={() => setHovered(null)}
        >
          {shown !== null && (
            <line x1={x(shown)} x2={x(shown)} y1={0} y2={HEIGHT} stroke="#c6d2ce" strokeWidth="1" />
          )}
          {series.map((s) => (
            <g key={s.name}>
              {count > 1 && (
                <polyline
                  points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}
              {s.values.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r={shown === i ? 5 : 4} fill={s.color} stroke="#ffffff" strokeWidth="2" />
              ))}
              {series.length > 1 && (
                <text x={x(last) + 9} y={y(s.values[last]) + 4} fontSize="12" fill="#55635f">
                  {s.short}
                </text>
              )}
            </g>
          ))}
          {dates.map((d, i) => (
            <rect
              key={d + i}
              x={x(i) - step / 2}
              y={0}
              width={step}
              height={HEIGHT}
              fill="transparent"
              tabIndex={0}
              aria-label={`${d}: ${format(series.map((s) => s.values[i]))} ${unit}`}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              className="outline-none"
            />
          ))}
        </svg>

        {shown !== null && (
          <div
            role="tooltip"
            className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-ink px-3 py-1.5 text-sm whitespace-nowrap text-white"
            style={{ left: `${(x(shown) / WIDTH) * 100}%` }}
          >
            <div className="font-semibold">{dates[shown]}</div>
            <div>
              {format(series.map((s) => s.values[shown]))} {unit}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
