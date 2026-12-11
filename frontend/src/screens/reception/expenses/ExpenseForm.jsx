import { useState } from "react";
import Card from "../../../components/Card";
import TextField from "../../../components/TextField";
import DatePicker from "../../../components/DatePicker";
import MoneyField from "../../../components/MoneyField";
import SelectField from "../../../components/SelectField";
import { expenseCategories } from "../../../data/expenseCategories";
import { formatDate, isValidDate, parseDate } from "../../../utils/dates";
import { earliestReceptionDate } from "./expenseRules";

function dateError(date, today) {
  if (!isValidDate(date)) return "Choose a date.";
  if (parseDate(date) > parseDate(today)) return "The date can't be after today.";
  const earliest = earliestReceptionDate(today);
  if (parseDate(date) < earliest) return `The date must be from ${formatDate(earliest)} to today.`;
  return "";
}

export default function ExpenseForm({ editing, today, staffNames, currentUser, onSave, onCancelEdit }) {
  const blank = { date: today, amount: "", description: "", category: "", paidBy: currentUser };
  const [form, setForm] = useState(editing ? { ...editing, amount: String(editing.amount) } : blank);
  const [triedToSave, setTriedToSave] = useState(false);

  const set = (field) => (value) => setForm({ ...form, [field]: value });
  const amount = Number(form.amount || 0);
  const errors = {
    date: triedToSave ? dateError(form.date, today) : "",
    amount: triedToSave && amount === 0 ? "Enter the amount." : "",
    description: triedToSave && !form.description.trim() ? "Say what the money was for." : "",
    category: triedToSave && !form.category ? "Choose a category." : "",
  };

  function save() {
    setTriedToSave(true);
    if (dateError(form.date, today) || amount === 0 || !form.description.trim() || !form.category) return;
    onSave({ ...form, amount, description: form.description.trim() });
    if (!editing) {
      setForm(blank);
      setTriedToSave(false);
    }
  }

  return (
    <Card title={editing ? "Correct an expense" : "Add an expense"} border={editing ? "border-2 border-amber" : undefined}>
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
        <DatePicker
          id="expense-date"
          label="Date"
          value={form.date}
          min={formatDate(earliestReceptionDate(today))}
          max={today}
          onChange={set("date")}
          error={errors.date}
        />

        <MoneyField id="expense-amount" label="Amount" value={form.amount} onChange={set("amount")} error={errors.amount} />

        <TextField
          id="expense-description"
          label="What was it for?"
          placeholder="e.g. Fuel for the generator"
          value={form.description}
          onChange={set("description")}
          error={errors.description}
        />

        <SelectField
          id="expense-category"
          label="Category"
          placeholder="Choose a category"
          options={expenseCategories}
          value={form.category}
          onChange={set("category")}
          error={errors.category}
        />

        <SelectField
          id="expense-paid-by"
          label="Paid by"
          options={staffNames}
          value={form.paidBy}
          onChange={set("paidBy")}
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={save}
            className="min-h-14 flex-[1_1_180px] cursor-pointer rounded-xl bg-teal text-lg font-bold text-white hover:bg-teal-dark"
          >
            {editing ? "Save changes" : "Save expense"}
          </button>
          {editing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="min-h-14 flex-[1_1_120px] cursor-pointer rounded-xl border-2 border-line bg-white text-lg font-bold text-ink hover:border-teal"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </Card>
  );
}
