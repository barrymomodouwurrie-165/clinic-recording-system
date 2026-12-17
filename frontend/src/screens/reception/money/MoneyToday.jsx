import TodayLabel from "../../../components/TodayLabel";
import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import Icon from "../../../components/Icon";
import IncomeSummary from "./IncomeSummary";
import TotalsCard from "./TotalsCard";
import PaymentsTable from "./PaymentsTable";
import CashDrawerCheck from "./CashDrawerCheck";
import OutstandingBalances from "./OutstandingBalances";
import { useClinicData } from "../../../store/clinicData";
import { totalsByPaidFrom } from "../expenses/expenseRules";

function totalsBy(payments, field, order) {
  const sums = {};
  order.forEach((key) => (sums[key] = 0));
  payments.forEach((p) => (sums[p[field]] = (sums[p[field]] || 0) + p.amount));
  return Object.entries(sums);
}

export default function MoneyToday() {
  const { patients, payments, expenses, todayClosing, closeDay: saveClosing, today: todayDate } = useClinicData();
  const [counted, setCounted] = useState(todayClosing ? todayClosing.counted : "");
  const [triedToClose, setTriedToClose] = useState(false);
  const closed = Boolean(todayClosing);

  const todayPayments = payments.filter((p) => p.date === todayDate);
  const todayExpenses = expenses.filter((e) => e.date === todayDate);

  const collected = todayPayments.reduce((sum, p) => sum + p.amount, 0);
  const consultationFees = todayPayments.reduce((sum, p) => sum + p.consultation, 0);
  const byMethod = totalsBy(todayPayments, "method", ["Cash", "Wave", "Bank"]);
  const byStaff = totalsBy(todayPayments, "takenBy", []);
  const cashTaken = byMethod.find(([method]) => method === "Cash")[1];
  const expensesBySource = totalsByPaidFrom(todayExpenses);
  const owing = patients.filter((p) => p.balance > 0);

  function closeDay() {
    setTriedToClose(true);
    if (counted === "") return;
    saveClosing(counted);
  }

  return (
    <AppLayout active="money">
      <header>
        <TodayLabel />
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Money today</h1>
      </header>

      {closed && (
        <div role="status" className="flex items-center gap-3 rounded-2xl bg-teal px-5 py-4 text-white">
          <Icon name="check" size={26} />
          <span className="text-[19px] font-bold">The day is closed. Today's totals are saved.</span>
        </div>
      )}

      <IncomeSummary collected={collected} consultationFees={consultationFees} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
        <TotalsCard title="By payment method" rows={byMethod} />
        <TotalsCard title="By staff member" rows={byStaff} />
      </div>

      <PaymentsTable payments={todayPayments} />

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <CashDrawerCheck
            cashTaken={cashTaken}
            doctorFees={consultationFees}
            cashExpenses={expensesBySource.Cash}
            waveExpenses={expensesBySource.Wave}
            bankExpenses={expensesBySource.Bank}
            counted={counted}
            onCountedChange={setCounted}
            error={triedToClose && counted === "" ? "Count the cash before closing the day." : ""}
          />
          {!closed && (
            <button
              type="button"
              onClick={closeDay}
              className="min-h-16 cursor-pointer rounded-xl bg-teal text-xl font-bold text-white hover:bg-teal-dark"
            >
              Close the day
            </button>
          )}
        </div>
        <div className="min-w-0 flex-[1_1_320px]">
          <OutstandingBalances patients={owing} />
        </div>
      </div>
    </AppLayout>
  );
}
