import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import Icon from "../../../components/Icon";
import ExpenseForm from "./ExpenseForm";
import RecentExpensesList from "./RecentExpensesList";
import { formatDalasi } from "../../../utils/money";
import {
  receptionUser,
  recentExpenses,
  staffAccounts,
  today,
  todayDate,
  waitingCount,
} from "../../../data/sampleData";

const staffNames = staffAccounts.map((s) => s.name);

export default function ReceptionExpenses() {
  const [expenses, setExpenses] = useState(recentExpenses);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  function saveExpense(expense) {
    if (editing) {
      setExpenses(expenses.map((e) => (e.id === editing.id ? { ...expense, id: editing.id } : e)));
      setMessage(`Changes saved: ${expense.description} — ${formatDalasi(expense.amount)}`);
      setEditing(null);
      return;
    }
    setExpenses([...expenses, { ...expense, id: Date.now() }]);
    setMessage(`Saved: ${expense.description} — ${formatDalasi(expense.amount)} on ${expense.date}`);
  }

  function deleteExpense(expense) {
    setExpenses(expenses.filter((e) => e.id !== expense.id));
    if (editing?.id === expense.id) setEditing(null);
    setMessage(`Deleted: ${expense.description} — ${formatDalasi(expense.amount)}`);
  }

  function startEditing(expense) {
    setEditing(expense);
    setMessage("");
  }

  return (
    <AppLayout role="reception" active="expenses" user={receptionUser} badges={{ home: waitingCount }}>
      <header>
        <div className="text-base text-muted">{today}</div>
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
            staffNames={staffNames}
            currentUser={receptionUser}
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
