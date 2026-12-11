import { useState } from "react";
import Card from "../../../components/Card";
import TextField from "../../../components/TextField";
import { useClinicData } from "../../../store/clinicData";
import { mainButton, plainButton, smallButton } from "./styles";

const paymentMethods = [
  ["Cash", "Goes into the cash drawer"],
  ["Wave", "Needs the Wave reference"],
  ["Bank", "Needs the bank reference"],
];

const localSettings = [
  ["Currency", "Dalasi (D)"],
  ["Phone numbers", "+220, 7 digits"],
  ["Date format", "DD/MM/YYYY"],
  ["Time zone", "The Gambia (GMT)"],
];

export default function ListsTab() {
  const { categories, addCategory, removeCategory } = useClinicData();
  const [name, setName] = useState("");
  const [tried, setTried] = useState(false);
  const [removing, setRemoving] = useState(null);

  const clean = name.trim();
  const duplicate = categories.some((c) => c.toLowerCase() === clean.toLowerCase());
  const error = tried && !clean ? "Enter the category name." : tried && duplicate ? "This category is already on the list." : "";

  function add() {
    setTried(true);
    if (!clean || duplicate) return;
    addCategory(clean);
    setName("");
    setTried(false);
  }

  return (
    <div className="flex flex-wrap items-start gap-5">
      <div className="min-w-0 flex-[3_1_420px]">
        <Card title={`Expense categories (${categories.length})`}>
          <p className="m-0 text-base text-muted">Reception picks one of these when adding an expense.</p>
          <ul className="m-0 flex list-none flex-col p-0">
            {categories.map((c) => (
              <li key={c} className="flex flex-col gap-3 border-b border-line-soft py-3 last:border-b-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <strong className="text-[17px]">{c}</strong>
                  {removing !== c && (
                    <button type="button" onClick={() => setRemoving(c)} className={smallButton}>
                      Remove
                    </button>
                  )}
                </div>
                {removing === c && (
                  <div className="flex flex-wrap items-center gap-3 rounded-xl bg-grey-soft p-4">
                    <span className="flex-[1_1_220px] text-base">
                      Remove {c}? Expenses already saved under it keep it.
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeCategory(c);
                        setRemoving(null);
                      }}
                      className="min-h-13 cursor-pointer rounded-xl bg-owed px-5 text-[17px] font-bold text-white hover:opacity-90"
                    >
                      Yes, remove
                    </button>
                    <button type="button" onClick={() => setRemoving(null)} className={plainButton}>
                      Keep it
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end gap-3 border-t border-line-soft pt-4">
            <div className="flex-[1_1_240px]">
              <TextField id="new-category" label="New category" value={name} onChange={setName} error={error} />
            </div>
            <button type="button" onClick={add} className={mainButton}>
              Add category
            </button>
          </div>
        </Card>
      </div>
      <div className="flex min-w-0 flex-[2_1_300px] flex-col gap-5">
        <Card title="Payment methods">
          <ul className="m-0 flex list-none flex-col p-0">
            {paymentMethods.map(([method, note]) => (
              <li key={method} className="flex flex-wrap justify-between gap-2 border-b border-line-soft py-2.5 last:border-b-0">
                <strong className="text-[17px]">{method}</strong>
                <span className="text-[15px] text-muted">{note}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Local settings">
          <dl className="m-0 flex flex-col">
            {localSettings.map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-2 border-b border-line-soft py-2.5 last:border-b-0">
                <dt className="text-base text-muted">{label}</dt>
                <dd className="m-0 text-[17px] font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>
    </div>
  );
}
