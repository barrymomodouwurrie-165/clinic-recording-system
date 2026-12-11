import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import MonthNav from "./MonthNav";
import CategoryBars from "./CategoryBars";
import MonthExpensesList from "./MonthExpensesList";
import { today } from "../../../data/sampleData";
import { useClinicData } from "../../../store/clinicData";
import { parseDate } from "../../../utils/dates";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const monthNumber = (date) => {
  const d = parseDate(date);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};

export default function AdminExpenses() {
  const { expenses, today: todayDate } = useClinicData();
  const thisMonth = monthNumber(todayDate);
  const firstMonth = Math.min(thisMonth, ...expenses.map((e) => monthNumber(e.date)));
  const [month, setMonth] = useState(thisMonth);

  const monthLabel = `${MONTHS[month % 12]} ${Math.floor(month / 12)}`;
  const monthExpenses = expenses.filter((e) => monthNumber(e.date) === month);

  return (
    <AppLayout active="expenses">
      <header>
        <div className="text-base text-muted">{today}</div>
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Expenses</h1>
        <p className="mt-1 mb-0 text-base text-muted">Expenses are recorded by reception and paid from the cash drawer.</p>
      </header>

      <MonthNav
        label={monthLabel}
        canGoBack={month > firstMonth}
        canGoForward={month < thisMonth}
        onBack={() => setMonth(month - 1)}
        onForward={() => setMonth(month + 1)}
      />

      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[1_1_340px]">
          <CategoryBars expenses={monthExpenses} monthLabel={monthLabel} />
        </div>
        <div className="min-w-0 flex-[1_1_400px]">
          <MonthExpensesList expenses={monthExpenses} monthLabel={monthLabel} today={todayDate} />
        </div>
      </div>
    </AppLayout>
  );
}
