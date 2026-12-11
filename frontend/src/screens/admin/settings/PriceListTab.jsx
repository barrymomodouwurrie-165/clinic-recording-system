import { useState } from "react";
import Card from "../../../components/Card";
import MoneyField from "../../../components/MoneyField";
import TextField from "../../../components/TextField";
import { useClinicData } from "../../../store/clinicData";
import { formatDalasi } from "../../../utils/money";
import { mainButton, plainButton, smallButton } from "./styles";

function PriceRow({ name, price, onSave }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(String(price));
  const [tried, setTried] = useState(false);

  function save() {
    setTried(true);
    if (!Number(value)) return;
    onSave(Number(value));
    setEditing(false);
  }

  return (
    <li className="flex flex-col gap-3 border-b border-line-soft py-3 last:border-b-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="flex-1 text-[17px]">{name}</strong>
        {!editing && (
          <>
            <strong className="text-[19px] tabular-nums">{formatDalasi(price)}</strong>
            <button
              type="button"
              onClick={() => {
                setValue(String(price));
                setTried(false);
                setEditing(true);
              }}
              className={smallButton}
            >
              Change price
            </button>
          </>
        )}
      </div>
      {editing && (
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-48">
            <MoneyField id={`price-${name}`} label="New price" value={value} onChange={setValue} error={tried && !Number(value) ? "Enter the price." : ""} />
          </div>
          <button type="button" onClick={save} className={mainButton}>
            Save
          </button>
          <button type="button" onClick={() => setEditing(false)} className={plainButton}>
            Cancel
          </button>
        </div>
      )}
    </li>
  );
}

export default function PriceListTab() {
  const { examList, consultationFee, addExam, changeExamPrice, changeConsultationFee } = useClinicData();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [tried, setTried] = useState(false);
  const [message, setMessage] = useState("");

  const cleanName = name.trim();
  const duplicate = examList.some((e) => e.name.toLowerCase() === cleanName.toLowerCase());
  const nameError = tried && !cleanName ? "Enter the exam name." : tried && duplicate ? "This exam is already on the list." : "";
  const priceError = tried && !Number(price) ? "Enter the price." : "";

  function add() {
    setTried(true);
    if (!cleanName || duplicate || !Number(price)) return;
    addExam(cleanName, Number(price));
    setMessage(`Added ${cleanName} — ${formatDalasi(Number(price))}`);
    setName("");
    setPrice("");
    setTried(false);
  }

  return (
    <div className="flex flex-wrap items-start gap-5">
      <div className="min-w-0 flex-[3_1_420px]">
        <Card title="Exam prices">
          <p className="m-0 text-base text-muted">
            Prices for referred patients. Reception can still change a price for one patient on Take payment.
          </p>
          <ul className="m-0 flex list-none flex-col p-0">
            {examList.map((e) => (
              <PriceRow key={e.name} name={e.name} price={e.price} onSave={(p) => changeExamPrice(e.name, p)} />
            ))}
          </ul>
        </Card>
      </div>
      <div className="flex min-w-0 flex-[2_1_300px] flex-col gap-5">
        <Card title="Consultation fee">
          <p className="m-0 text-base text-muted">Added once per visit when the patient was not referred. It goes to the doctor.</p>
          <ul className="m-0 flex list-none flex-col p-0">
            <PriceRow name="Consultation fee" price={consultationFee} onSave={changeConsultationFee} />
          </ul>
        </Card>
        <Card title="Add exam">
          <TextField id="new-exam-name" label="Exam name" value={name} onChange={setName} error={nameError} />
          <MoneyField id="new-exam-price" label="Price" value={price} onChange={setPrice} error={priceError} />
          <button type="button" onClick={add} className={mainButton}>
            Add exam
          </button>
          {message && (
            <div role="status" className="rounded-xl bg-teal-soft px-4 py-3 text-base font-semibold text-teal-dark">
              {message}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
