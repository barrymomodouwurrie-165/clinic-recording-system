import { useState } from "react";
import MoneyField from "../../../components/MoneyField";
import { formatDalasi } from "../../../utils/money";

export default function ExamRow({ exam, onPriceChange, showError }) {
  const [editing, setEditing] = useState(exam.price === null);
  const priceMissing = exam.price === null || exam.price === 0;

  return (
    <li className="flex flex-col gap-2 border-b border-line-soft py-3.5 last:border-b-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[17px] font-semibold">{exam.name}</span>
        {!editing && <span className="text-[19px] font-bold">{formatDalasi(exam.price)}</span>}
      </div>

      {editing ? (
        <div className="flex flex-wrap items-end gap-2.5">
          <div className="min-w-40 flex-1">
            <MoneyField
              id={`price-${exam.name.replace(/\s+/g, "-")}`}
              label={exam.price === null ? "Price not set — enter price" : "New price"}
              value={exam.price === null ? "" : String(exam.price)}
              onChange={(v) => onPriceChange(v === "" ? null : Number(v))}
              error={showError && priceMissing ? `Enter a price for ${exam.name}.` : ""}
            />
          </div>
          {!priceMissing && (
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="mb-0 min-h-13 cursor-pointer rounded-xl border-2 border-teal bg-white px-5 text-base font-bold text-teal"
            >
              Done
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="min-h-11 w-fit cursor-pointer border-0 bg-transparent p-0 text-[15px] font-semibold text-teal underline"
        >
          Change price
        </button>
      )}
    </li>
  );
}
