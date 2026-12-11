import { useState } from "react";
import TextField from "../../../components/TextField";
import DatePicker from "../../../components/DatePicker";
import { mainButton, plainButton, smallButton } from "../settings/styles";

export default function FixRow({ row, today, onFix, onSkip }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(row.record.name);
  const [phone, setPhone] = useState(row.record.phone ? row.record.phone.slice(5) : row.phoneText);
  const [date, setDate] = useState(row.record.date);

  const needsName = row.problems.some((p) => p === "Missing name");
  const needsPhone = row.problems.some((p) => p.startsWith("Phone"));
  const needsDate = !needsName && !needsPhone ? true : row.problems.some((p) => !p.startsWith("Phone") && p !== "Missing name");

  return (
    <li className="flex flex-col gap-3 border-b border-line-soft py-3.5 last:border-b-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex flex-col">
          <strong className="text-[17px]">
            Row {row.line}: {row.record.name || "(no name)"}
          </strong>
          <span className="text-[15px] font-semibold text-owed">{row.problems.join(" · ")}</span>
        </span>
        {!open && (
          <span className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setOpen(true)} className={smallButton}>
              Fix
            </button>
            <button type="button" onClick={onSkip} className={smallButton}>
              Leave out
            </button>
          </span>
        )}
      </div>
      {open && (
        <div className="flex flex-col gap-3 rounded-xl bg-grey-soft p-4">
          {needsName && <TextField id={`fix-name-${row.line}`} label="Patient name" value={name} onChange={setName} />}
          {needsPhone && (
            <TextField id={`fix-phone-${row.line}`} label="Phone (7 digits, or leave empty)" value={phone} onChange={setPhone} inputMode="numeric" />
          )}
          {needsDate && <DatePicker id={`fix-date-${row.line}`} label="Date of the visit" value={date} onChange={setDate} max={today} />}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onFix({ name, phone, date });
                setOpen(false);
              }}
              className={mainButton}
            >
              Save fix
            </button>
            <button type="button" onClick={() => setOpen(false)} className={plainButton}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </li>
  );
}
