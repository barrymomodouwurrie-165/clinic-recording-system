export default function ReportTable({ columns, rows, highlight }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-base">
        <thead>
          <tr className="border-b-2 border-line-soft text-muted">
            {columns.map((c, i) => (
              <th key={c.key} className={`py-2 pr-4 font-semibold ${i > 0 ? "text-right" : ""}`}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, n) => (
            <tr key={n} className={`border-b border-line-soft last:border-b-0 ${highlight === n ? "bg-grey-soft font-bold" : ""}`}>
              {columns.map((c, i) => (
                <td key={c.key} className={`py-2.5 pr-4 tabular-nums ${i > 0 ? "text-right" : "font-semibold"}`}>
                  {c.format ? c.format(r[c.key]) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
