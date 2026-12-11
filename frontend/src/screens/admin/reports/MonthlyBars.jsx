import { useState } from "react";

const WIDTH = 640;
const HEIGHT = 240;
const LEFT = 64;
const RIGHT = 8;
const TOP = 12;
const BOTTOM = 30;
const MAX_BAR = 24;
const GAP = 2;

function niceTop(value) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * power * 4 >= value) * power;
  return step * 4;
}

function barPath(x, y, w, h) {
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
}

export default function MonthlyBars({ labels, fullLabels, series, format, axisFormat, selected, onSelect, title }) {
  const [hovered, setHovered] = useState(null);
  const top = niceTop(Math.max(0, ...series.flatMap((s) => s.values)));
  const plotW = WIDTH - LEFT - RIGHT;
  const plotH = HEIGHT - TOP - BOTTOM;
  const band = plotW / labels.length;
  const barW = Math.min(MAX_BAR, (band * 0.7 - GAP * (series.length - 1)) / series.length);
  const groupW = barW * series.length + GAP * (series.length - 1);
  const y = (v) => TOP + plotH - (v / top) * plotH;
  const ticks = [0, 1, 2, 3, 4].map((i) => (top / 4) * i);

  return (
    <div className="flex flex-col gap-3">
      {series.length > 1 && (
        <div className="flex flex-wrap gap-4 text-[15px] text-ink" aria-hidden="true">
          {series.map((s) => (
            <span key={s.name} className="flex items-center gap-2">
              <span className="size-3 rounded-[3px]" style={{ background: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      )}
      <div className="relative">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="block h-auto w-full"
          role="img"
          aria-label={title}
          onMouseLeave={() => setHovered(null)}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={LEFT} x2={WIDTH - RIGHT} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#c6d2ce" : "#dde5e2"} strokeWidth="1" />
              <text x={LEFT - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#55635f">
                {axisFormat(t)}
              </text>
            </g>
          ))}
          {labels.map((label, i) => {
            const groupX = LEFT + band * i + (band - groupW) / 2;
            const isSelected = i === selected;
            return (
              <g key={label}>
                {(isSelected || hovered === i) && (
                  <rect x={LEFT + band * i + 2} y={TOP} width={band - 4} height={plotH} rx="6" fill={isSelected ? "#e9efed" : "#f4f7f6"} />
                )}
                {series.map((s, n) => {
                  const v = s.values[i];
                  if (!v) return null;
                  return <path key={s.name} d={barPath(groupX + n * (barW + GAP), y(v), barW, y(0) - y(v))} fill={s.color} />;
                })}
                <text
                  x={LEFT + band * i + band / 2}
                  y={HEIGHT - 10}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight={isSelected ? "700" : "400"}
                  fill={isSelected ? "#14201d" : "#55635f"}
                >
                  {label}
                </text>
                <rect
                  x={LEFT + band * i}
                  y={0}
                  width={band}
                  height={HEIGHT}
                  fill="transparent"
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  aria-label={`${fullLabels[i]}: ${series.map((s) => `${s.name} ${format(s.values[i])}`).join(", ")}`}
                  onMouseEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  onClick={() => onSelect(i)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelect(i))}
                  className="cursor-pointer outline-none"
                />
              </g>
            );
          })}
        </svg>
        {hovered !== null && (
          <div
            role="tooltip"
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg bg-ink px-3 py-2 text-sm whitespace-nowrap text-white"
            style={{ left: `${((LEFT + band * hovered + band / 2) / WIDTH) * 100}%` }}
          >
            <div className="font-semibold">{fullLabels[hovered]}</div>
            {series.map((s) => (
              <div key={s.name} className="flex items-center gap-2">
                <span className="size-2.5 rounded-[2px]" style={{ background: s.color }} />
                {s.name}: {format(s.values[hovered])}
              </div>
            ))}
            <div className="text-[#b9d0ca]">Click to see this month</div>
          </div>
        )}
      </div>
    </div>
  );
}
