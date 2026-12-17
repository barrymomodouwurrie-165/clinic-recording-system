import { useState } from "react";
import TodayLabel from "../../../components/TodayLabel";
import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/Card";
import SummaryRow from "./SummaryRow";
import MoneyTable from "./MoneyTable";
import WeekExpensesList from "./WeekExpensesList";
import { useClinicData } from "../../../store/clinicData";
import { addDays, dayName, formatDate, parseDate } from "../../../utils/dates";
import { dayTotals, methodTotals, weekDates, weekStart } from "./weekData";

const navButton =
  "min-h-13 cursor-pointer rounded-xl border-2 border-line bg-white px-5 text-base font-bold text-teal hover:border-teal disabled:cursor-not-allowed disabled:opacity-40";

const dayColumns = [
  { key: "day", label: "Day" },
  { key: "collected", label: "Collected", money: true },
  { key: "doctorFees", label: "Doctor's fees", money: true },
  { key: "income", label: "Clinic income", money: true },
  { key: "expenses", label: "Expenses", money: true },
  { key: "leftOver", label: "Left over", money: true },
];

const methodColumns = [
  { key: "method", label: "Method" },
  { key: "cameIn", label: "Came in", money: true },
  { key: "doctorFees", label: "Doctor's fees", money: true },
  { key: "expenses", label: "Expenses", money: true },
  { key: "left", label: "Left", money: true },
];

function methodSum(rows) {
  const add = (key) => rows.reduce((total, r) => total + r[key], 0);
  return { cameIn: add("cameIn"), doctorFees: add("doctorFees"), expenses: add("expenses"), left: add("left") };
}

export default function WeeklyRecord() {
  const { payments, expenses, today } = useClinicData();
  const thisWeek = weekStart(today).getTime();
  const firstWeek = Math.min(thisWeek, ...[...payments, ...expenses].map((x) => weekStart(x.date).getTime()));
  const [start, setStart] = useState(thisWeek);

  const dates = weekDates(new Date(start));
  const inWeek = (x) => dates.includes(x.date);
  const weekPayments = payments.filter(inWeek);
  const weekExpenses = expenses.filter(inWeek);
  const isCurrent = start === thisWeek;
  const label = `${dates[0]} to ${dates[dates.length - 1]}`;

  const dayRows = dates
    .filter((date) => parseDate(date) <= parseDate(today))
    .map((date) => ({
      day: `${date === today ? "Today" : dayName(date)} ${date.slice(0, 5)}`,
      ...dayTotals(
        weekPayments.filter((p) => p.date === date),
        weekExpenses.filter((e) => e.date === date)
      ),
    }));
  const totals = dayTotals(weekPayments, weekExpenses);
  const methodRows = methodTotals(weekPayments, weekExpenses);
  const methodTotal = { method: "Total", ...methodSum(methodRows) };

  const move = (weeks) => setStart(addDays(new Date(start), weeks * 7).getTime());

  return (
    <AppLayout active="week">
      <header>
        <TodayLabel />
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Weekly record</h1>
        <p className="mt-1 mb-0 text-base text-muted">Money that came in and money spent, Saturday to Friday.</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" disabled={start <= firstWeek} onClick={() => move(-1)} className={navButton}>
          ‹ Previous week
        </button>
        <h2 className="m-0 text-center text-[22px] font-bold">
          {isCurrent ? "This week" : `Week of ${formatDate(new Date(start))}`}
          <span className="block text-base font-semibold text-muted">{label}</span>
        </h2>
        <button type="button" disabled={isCurrent} onClick={() => move(1)} className={navButton}>
          Next week ›
        </button>
      </div>

      <SummaryRow totals={totals} />

      <Card title="Day by day">
        <MoneyTable columns={dayColumns} rows={dayRows} total={{ day: "Week total", ...totals }} />
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[1_1_420px]">
          <Card title="By payment method">
            <MoneyTable columns={methodColumns} rows={methodRows} total={methodTotal} />
            <p className="m-0 text-[15px] text-muted">
              Doctor's fees are given from the cash drawer. Expenses come off the place they were paid from.
            </p>
          </Card>
        </div>
        <div className="min-w-0 flex-[1_1_340px]">
          <WeekExpensesList expenses={weekExpenses} today={today} />
        </div>
      </div>
    </AppLayout>
  );
}
