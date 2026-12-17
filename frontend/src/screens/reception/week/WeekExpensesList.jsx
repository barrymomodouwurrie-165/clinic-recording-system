import Card from "../../../components/Card";
import ExpenseItem from "../expenses/ExpenseItem";
import { groupByDate, paidFromText } from "../expenses/expenseRules";
import { dayName } from "../../../utils/dates";
import { formatDalasi } from "../../../utils/money";

export default function WeekExpensesList({ expenses, today }) {
  const groups = groupByDate(expenses);

  return (
    <Card title="Expenses this week">
      {groups.length === 0 && <div className="text-base text-muted">No expenses this week.</div>}
      {groups.map((group) => (
        <section key={group.date} aria-label={group.date} className="flex flex-col gap-1">
          <h3 className="m-0 flex justify-between gap-3 text-base font-bold text-muted">
            <span>
              {group.date === today ? "Today" : dayName(group.date)} {group.date}
            </span>
            <span>{formatDalasi(group.items.reduce((sum, e) => sum + e.amount, 0))}</span>
          </h3>
          <ul className="m-0 flex list-none flex-col p-0">
            {group.items.map((e) => (
              <ExpenseItem key={e.id} expense={e} readOnly />
            ))}
          </ul>
        </section>
      ))}
      {expenses.length > 0 && (
        <div className="flex flex-col gap-0.5 rounded-xl bg-amber-soft px-4 py-2.5 text-amber-dark">
          <div className="flex justify-between text-[17px] font-bold">
            <span>Week total</span>
            <span>{formatDalasi(expenses.reduce((sum, e) => sum + e.amount, 0))}</span>
          </div>
          <span className="text-sm">{paidFromText(expenses)}</span>
        </div>
      )}
    </Card>
  );
}
