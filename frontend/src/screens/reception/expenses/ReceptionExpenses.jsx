import TodayLabel from "../../../components/TodayLabel";
import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import Icon from "../../../components/Icon";
import ExpenseForm from "./ExpenseForm";
import RecentExpensesList from "./RecentExpensesList";
import { formatDalasi } from "../../../utils/money";
import { todayDate } from "../../../data/sampleData";
import { useSession } from "../../../store/session";
import { useClinicData } from "../../../store/clinicData";
import { earliestReceptionDate } from "./expenseRules";
import { formatDate } from "../../../utils/dates";


export default function ReceptionExpenses() {
  const { user, accounts } = useSession();
  const staffNames = accounts.filter((s) => s.role !== "admin" && s.active !== false).map((s) => s.name);
  const { expenses, addExpense, editExpense, deleteExpense: removeExpense } = useClinicData();
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  function saveExpense(expense) {
    if (editing) {
      editExpense(editing.id, expense);
      setMessage(`Changes saved: ${expense.description} — ${formatDalasi(expense.amount)}`);
      setEditing(null);
      return;
    }
    addExpense(expense);
    setMessage(`Saved: ${expense.description} — ${formatDalasi(expense.amount)} from ${expense.paidFrom} on ${expense.date}`);
  }

  function deleteExpense(expense) {
    removeExpense(expense.id);
    if (editing?.id === expense.id) setEditing(null);
    setMessage(`Deleted: ${expense.description} — ${formatDalasi(expense.amount)}`);
  }

  function startEditing(expense) {
    setEditing(expense);
    setMessage("");
  }

  return (
    <AppLayout active="expenses">
      <header>
        <TodayLabel />
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Expenses</h1>
      </header>

      {message && (
        <div role="status" className="flex items-center gap-3 rounded-2xl bg-teal px-5 py-4 text-white">
          <Icon name="check" size={24} />
          <span className="text-[17px] font-bold">{message}</span>
        </div>
      )}

      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[1_1_340px]">
          <ExpenseForm
            key={editing ? editing.id : "new"}
            editing={editing}
            today={todayDate}
            earliestDate={formatDate(earliestReceptionDate(todayDate))}
            staffNames={staffNames}
            currentUser={user.name}
            onSave={saveExpense}
            onCancelEdit={() => setEditing(null)}
          />
        </div>
        <div className="min-w-0 flex-[1_1_340px]">
          <RecentExpensesList
            expenses={expenses}
            today={todayDate}
            editingId={editing?.id}
            onEdit={startEditing}
            onDelete={deleteExpense}
          />
        </div>
      </div>
    </AppLayout>
  );
}
