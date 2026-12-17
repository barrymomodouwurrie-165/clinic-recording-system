import { useState } from "react";
import Card from "../../../components/Card";
import { formatDalasi } from "../../../utils/money";
import { paidFromText } from "../../reception/expenses/expenseRules";

const BAR = "#257de0";

export default function CategoryBars({ expenses, monthLabel }) {
  const [hovered, setHovered] = useState(null);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totals = Object.entries(
    expenses.reduce((sums, e) => ({ ...sums, [e.category]: (sums[e.category] || 0) + e.amount }), {})
  ).sort((a, b) => b[1] - a[1]);
  const largest = totals.length > 0 ? totals[0][1] : 0;
  const countOf = (category) => expenses.filter((e) => e.category === category).length;

  return (
    <Card title="Month totals by category">
      <div className="flex flex-col">
        <span className="text-base text-muted">Spent in {monthLabel}</span>
        <strong className="text-[40px] leading-tight">{formatDalasi(total)}</strong>
        <span className="text-[15px] text-muted">
          {expenses.length} {expenses.length === 1 ? "expense" : "expenses"}
          {expenses.length > 0 && ` · ${paidFromText(expenses)}`}
        </span>
      </div>

      {totals.length === 0 && <div className="text-base text-muted">No expenses this month.</div>}

      <ul className="m-0 flex list-none flex-col gap-1 p-0" aria-label={`Totals by category for ${monthLabel}`}>
        {totals.map(([category, amount]) => {
          const share = Math.round((amount / total) * 100);
          return (
            <li
              key={category}
              tabIndex={0}
              onMouseEnter={() => setHovered(category)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(category)}
              onBlur={() => setHovered(null)}
              aria-label={`${category}: ${formatDalasi(amount)}, ${share}% of the month, ${countOf(category)} expenses`}
              className={`relative flex flex-col gap-1.5 rounded-lg px-2 py-2 outline-none ${hovered === category ? "bg-grey-soft" : ""}`}
            >
              <div className="flex items-baseline justify-between gap-3 text-base">
                <span className="font-semibold text-ink">{category}</span>
                <span className="font-bold text-ink">{formatDalasi(amount)}</span>
              </div>
              <div className="h-2.5 w-full">
                <div
                  className="h-full rounded-r-[4px]"
                  style={{ width: `${Math.max(2, (amount / largest) * 100)}%`, background: BAR }}
                />
              </div>
              {hovered === category && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute right-2 bottom-full z-10 rounded-lg bg-ink px-3 py-1.5 text-sm whitespace-nowrap text-white"
                >
                  {share}% of the month · {countOf(category)} {countOf(category) === 1 ? "expense" : "expenses"}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
