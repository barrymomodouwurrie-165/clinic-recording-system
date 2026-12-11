const BAR = "#257de0";

export default function RankedBars({ rows, format, empty }) {
  if (rows.length === 0) return <div className="text-base text-muted">{empty}</div>;
  const largest = rows[0].value;
  const total = rows.reduce((sum, r) => sum + r.value, 0);

  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {rows.map((r) => (
        <li key={r.label} className="flex flex-col gap-1.5" title={`${Math.round((r.value / total) * 100)}% of the month`}>
          <div className="flex items-baseline justify-between gap-3 text-base">
            <span className="font-semibold text-ink">{r.label}</span>
            <span className="font-bold text-ink">
              {format(r.value)} <span className="font-normal text-muted">· {Math.round((r.value / total) * 100)}%</span>
            </span>
          </div>
          <div className="h-2.5 w-full">
            <div className="h-full rounded-r-[4px]" style={{ width: `${Math.max(2, (r.value / largest) * 100)}%`, background: BAR }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
