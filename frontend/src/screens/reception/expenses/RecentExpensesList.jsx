import { useState } from "react";
import Card from "../../../components/Card";
import ExpenseItem from "./ExpenseItem";
import { formatDalasi } from "../../../utils/money";
import { dayName, parseDate } from "../../../utils/dates";
import { earliestReceptionDate } from "./expenseRules";

const RECENT_DAYS = 2;

function groupByDate(expenses) {
  const dates = [...new Set(expenses.map((e) => e.date))].sort((a, b) => parseDate(b) - parseDate(a));
  return dates.map((date) => ({ date, items: expenses.filter((e) => e.date === date) }));
}

export default function RecentExpensesList({ expenses, today, editingId, onEdit, onDelete }) {
  const [showAll, setShowAll] = useState(false);

  const weekStart = earliestReceptionDate(today);
  const lastSevenDays = groupByDate(expenses.filter((e) => parseDate(e.date) >= weekStart));
  const groups = showAll ? lastSevenDays : lastSevenDays.slice(0, RECENT_DAYS);

  const toggle = lastSevenDays.length > RECENT_DAYS && (
    <button
      type="button"
      onClick={() => setShowAll(!showAll)}
      className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-base font-semibold text-teal hover:border-teal"
    >
      {showAll ? "Show recent" : "See all (7 days)"}
    </button>
  );

  return (
    <Card title={showAll ? "Expenses — last 7 days" : "Recent expenses"} action={toggle}>
      {groups.length === 0 && <div className="text-base text-muted">No expenses in the last 7 days.</div>}
      {groups.map((group) => {
        const total = group.items.reduce((sum, e) => sum + e.amount, 0);
        const isToday = group.date === today;
        return (
          <section key={group.date} aria-label={group.date} className="flex flex-col gap-1">
            <h3 className="m-0 text-base font-bold text-muted">
              {isToday ? "Today" : dayName(group.date)} {group.date}
            </h3>
            <ul className="m-0 flex list-none flex-col p-0">
              {group.items.map((e) => (
                <ExpenseItem
                  key={e.id}
                  expense={e}
                  isEditing={e.id === editingId}
                  onEdit={() => onEdit(e)}
                  onDelete={() => onDelete(e)}
                />
              ))}
            </ul>
            <div
              className={`flex flex-col gap-0.5 rounded-xl px-4 py-2.5 ${
                isToday ? "bg-amber-soft text-amber-dark" : "bg-grey-soft text-ink"
              }`}
            >
              <div className="flex justify-between text-[17px] font-bold">
                <span>Total</span>
                <span>{formatDalasi(total)}</span>
              </div>
              <span className="text-sm">Taken from the cash drawer</span>
            </div>
          </section>
        );
      })}
    </Card>
  );
}
