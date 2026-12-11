import { useState } from "react";
import Card from "../../../components/Card";
import DatePicker from "../../../components/DatePicker";
import TextField from "../../../components/TextField";
import { addDays, formatDate, parseDate } from "../../../utils/dates";
import { pregnancyFromLmp } from "../../../utils/pregnancy";
import { cancelButton, editButton, saveButton } from "./editButtons";

const MAX_PREGNANCY_DAYS = 300;

export default function PregnancyDetails({ pregnancy, sex, today, canEdit, onSave }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ lmp: "", gravida: "", para: "" });
  const [triedToSave, setTriedToSave] = useState(false);

  if (sex === "Male" && !pregnancy) return null;

  const earliestLmp = formatDate(addDays(parseDate(today), -MAX_PREGNANCY_DAYS));
  const set = (field) => (value) => setForm({ ...form, [field]: value.replace(/\D/g, "") });

  function startEditing() {
    setForm(
      pregnancy
        ? { lmp: pregnancy.lmp, gravida: String(pregnancy.gravida), para: String(pregnancy.para) }
        : { lmp: "", gravida: "", para: "" }
    );
    setTriedToSave(false);
    setEditing(true);
  }

  function save() {
    setTriedToSave(true);
    if (!form.lmp) return;
    onSave({ lmp: form.lmp, gravida: Number(form.gravida || 0), para: Number(form.para || 0) });
    setEditing(false);
  }

  function remove() {
    onSave(null);
    setEditing(false);
  }

  if (editing) {
    return (
      <Card title={pregnancy ? "Change pregnancy details" : "Add pregnancy details"} border="border-2 border-doctor">
        <DatePicker
          id="lmp"
          label="First day of last period (LMP)"
          value={form.lmp}
          min={earliestLmp}
          max={today}
          onChange={(lmp) => setForm({ ...form, lmp })}
          error={triedToSave && !form.lmp ? "Choose the date of the last period." : ""}
        />
        {form.lmp && (
          <div className="rounded-xl bg-doctor-soft px-4 py-3 text-base text-doctor-dark">
            {(() => {
              const p = pregnancyFromLmp(form.lmp, today);
              return `${p.weeks} weeks ${p.days} days pregnant · due ${p.dueDate}`;
            })()}
          </div>
        )}
        <div className="flex flex-wrap gap-4">
          <div className="w-40">
            <TextField id="gravida" label="Pregnancies (gravida)" inputMode="numeric" value={form.gravida} onChange={set("gravida")} />
          </div>
          <div className="w-40">
            <TextField id="para" label="Births (para)" inputMode="numeric" value={form.para} onChange={set("para")} />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={save} className={saveButton}>
            Save
          </button>
          <button type="button" onClick={() => setEditing(false)} className={cancelButton}>
            Cancel
          </button>
        </div>
        {pregnancy && (
          <button
            type="button"
            onClick={remove}
            className="min-h-11 w-fit cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-base font-semibold text-owed hover:border-owed"
          >
            She is no longer pregnant — remove
          </button>
        )}
      </Card>
    );
  }

  const action = canEdit && (
    <button type="button" onClick={startEditing} className={editButton}>
      {pregnancy ? "Change" : "Add pregnancy"}
    </button>
  );

  if (!pregnancy) {
    return (
      <Card title="Pregnancy" action={action}>
        <div className="text-base text-muted">Not pregnant.</div>
      </Card>
    );
  }

  const { weeks, days, dueDate } = pregnancyFromLmp(pregnancy.lmp, today);
  const rows = [
    ["Last period (LMP)", pregnancy.lmp],
    ["Weeks pregnant", `${weeks} weeks ${days} days`],
    ["Due date", dueDate],
    ["Pregnancies (gravida)", pregnancy.gravida],
    ["Births (para)", pregnancy.para],
  ];

  return (
    <Card title="Pregnancy" action={action}>
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-base">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="m-0 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
