import { useState } from "react";
import { formatDalasi } from "../../../utils/money";
import { paidFromOf } from "./expenseRules";

const smallButton = "min-h-11 cursor-pointer rounded-xl border-2 px-4 text-[15px] font-bold";

export default function ExpenseItem({ expense, isEditing, onEdit, onDelete, readOnly = false }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <li
      className={`flex flex-col gap-2.5 border-b border-line-soft py-3 last:border-b-0 ${
        isEditing ? "rounded-xl bg-amber-soft px-3" : ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex flex-1 flex-col">
          <strong className="text-[17px]">{expense.description}</strong>
          <span className="text-[15px] text-muted">
            {expense.category} · {paidFromOf(expense)} · Paid by {expense.paidBy}
          </span>
        </span>
        <strong className="text-[19px]">{formatDalasi(expense.amount)}</strong>
      </div>

      {isEditing && <span className="text-sm font-bold text-amber-dark">Correcting this expense…</span>}

      {!readOnly && !isEditing && !confirming && (
        <div className="flex gap-2">
          <button type="button" onClick={onEdit} className={`${smallButton} border-line bg-white text-teal hover:border-teal`}>
            Edit
          </button>
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className={`${smallButton} border-line bg-white text-owed hover:border-owed`}
          >
            Delete
          </button>
        </div>
      )}

      {confirming && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-owed bg-white px-4 py-3">
          <span className="flex-1 text-base font-semibold text-owed">Delete this expense?</span>
          <button type="button" onClick={onDelete} className={`${smallButton} border-owed bg-owed text-white`}>
            Yes, delete it
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className={`${smallButton} border-line bg-white text-ink`}
          >
            Keep it
          </button>
        </div>
      )}
    </li>
  );
}
