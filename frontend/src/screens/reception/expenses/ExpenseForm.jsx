import { useState } from "react";
import Card from "../../../components/Card";
import TextField from "../../../components/TextField";
import DatePicker from "../../../components/DatePicker";
import MoneyField from "../../../components/MoneyField";
import SelectField from "../../../components/SelectField";
import ChoiceButtons from "../../../components/ChoiceButtons";
import { useClinicData } from "../../../store/clinicData";
import { isValidDate, parseDate } from "../../../utils/dates";
import { PAID_FROM, paidFromOf } from "./expenseRules";

function dateError(date, today, earliestDate) {
  if (!isValidDate(date)) return "Choose a date.";
  if (parseDate(date) > parseDate(today)) return "The date can't be after today.";
  if (earliestDate && parseDate(date) < parseDate(earliestDate)) return `The date must be from ${earliestDate} to today.`;
  return "";
}

export default function ExpenseForm({ editing, today, earliestDate, staffNames, currentUser, onSave, onCancelEdit }) {
  const { categories } = useClinicData();
  const blank = { date: today, amount: "", description: "", category: "", paidFrom: "", paidBy: currentUser };
  const [form, setForm] = useState(
    editing ? { ...editing, amount: String(editing.amount), paidFrom: paidFromOf(editing) } : blank
  );
  const [triedToSave, setTriedToSave] = useState(false);

  const set = (field) => (value) => setForm({ ...form, [field]: value });
  const amount = Number(form.amount || 0);
  const errors = {
    date: triedToSave ? dateError(form.date, today, earliestDate) : "",
    amount: triedToSave && amount === 0 ? "Enter the amount." : "",
    description: triedToSave && !form.description.trim() ? "Say what the money was for." : "",
    category: triedToSave && !form.category ? "Choose a category." : "",
    paidFrom: triedToSave && !form.paidFrom ? "Choose where the money came from." : "",
  };

  function save() {
    setTriedToSave(true);
    if (dateError(form.date, today, earliestDate) || amount === 0 || !form.description.trim() || !form.category || !form.paidFrom) return;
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
          min={earliestDate}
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
          options={editing && !categories.includes(editing.category) ? [...categories, editing.category] : categories}
          value={form.category}
          onChange={set("category")}
          error={errors.category}
        />

        <div className="flex flex-col gap-1.5">
          <ChoiceButtons label="Paid from" options={PAID_FROM} value={form.paidFrom} onChange={set("paidFrom")} />
          {form.paidFrom === "Cash" && <span className="text-[15px] text-muted">Taken from the cash drawer</span>}
          {(form.paidFrom === "Wave" || form.paidFrom === "Bank") && (
            <span className="text-[15px] text-muted">Paid from the clinic's {form.paidFrom} account, not the cash drawer</span>
          )}
          {errors.paidFrom && <div className="text-[15px] font-semibold text-owed">{errors.paidFrom}</div>}
        </div>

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
