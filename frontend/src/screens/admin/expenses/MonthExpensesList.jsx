import Card from "../../../components/Card";
import ExpenseItem from "../../reception/expenses/ExpenseItem";
import { groupByDate } from "../../reception/expenses/expenseRules";
import { dayName } from "../../../utils/dates";
import { formatDalasi } from "../../../utils/money";

export default function MonthExpensesList({ expenses, monthLabel, today }) {
  const groups = groupByDate(expenses);

  return (
    <Card title={`${monthLabel} expenses`}>
      {groups.length === 0 && <div className="text-base text-muted">No expenses this month.</div>}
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
    </Card>
  );
}
