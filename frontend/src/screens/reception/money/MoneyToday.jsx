import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import Icon from "../../../components/Icon";
import IncomeSummary from "./IncomeSummary";
import TotalsCard from "./TotalsCard";
import PaymentsTable from "./PaymentsTable";
import CashDrawerCheck from "./CashDrawerCheck";
import OutstandingBalances from "./OutstandingBalances";
import {
  allPatients,
  receptionUser,
  today,
  todayExpenses,
  todayPayments,
  waitingCount,
} from "../../../data/sampleData";

function totalsBy(payments, field, order) {
  const sums = {};
  order.forEach((key) => (sums[key] = 0));
  payments.forEach((p) => (sums[p[field]] = (sums[p[field]] || 0) + p.amount));
  return Object.entries(sums);
}

export default function MoneyToday() {
  const [counted, setCounted] = useState("");
  const [triedToClose, setTriedToClose] = useState(false);
  const [closed, setClosed] = useState(false);

  const collected = todayPayments.reduce((sum, p) => sum + p.amount, 0);
  const consultationFees = todayPayments.reduce((sum, p) => sum + p.consultation, 0);
  const byMethod = totalsBy(todayPayments, "method", ["Cash", "Wave", "Bank"]);
  const byStaff = totalsBy(todayPayments, "takenBy", []);
  const cashTaken = byMethod.find(([method]) => method === "Cash")[1];
  const expensesTotal = todayExpenses.reduce((sum, e) => sum + e.amount, 0);
  const owing = allPatients.filter((p) => p.balance > 0);

  function closeDay() {
    setTriedToClose(true);
    if (counted === "") return;
    setClosed(true);
  }

  return (
    <AppLayout role="reception" active="money" user={receptionUser} badges={{ home: waitingCount }}>
      <header>
        <div className="text-base text-muted">{today}</div>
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
            expenses={expensesTotal}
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
