import { useState } from "react";
import Card from "../../../components/Card";
import SelectField from "../../../components/SelectField";
import { FIELDS } from "./importRules";
import { mainButton, plainButton } from "../settings/styles";

const NOT_IN_FILE = "Not in this file";

export default function MatchStep({ fileName, sheet, columns, onColumns, fallbackYear, onFallbackYear, years, onBack, onNext }) {
  const [tried, setTried] = useState(false);
  const sample = sheet.rows[0] || [];
  const missing = FIELDS.filter((f) => f.required && columns[f.key] === null);

  function next() {
    setTried(true);
    if (missing.length === 0) onNext();
  }

  return (
    <div className="flex flex-wrap items-start gap-5">
      <div className="min-w-0 flex-[3_1_480px]">
        <Card title={`Match columns — ${fileName}`}>
          <p className="m-0 text-base text-muted">
            {sheet.rows.length} rows found. For each item, choose the column of the Patient log that holds it. Columns were matched
            by their names; check them.
          </p>
          <ul className="m-0 flex list-none flex-col p-0">
            {FIELDS.map((f) => {
              const index = columns[f.key];
              const error = tried && f.required && index === null ? `Choose the column with the ${f.label.toLowerCase()}.` : "";
              return (
                <li key={f.key} className="grid grid-cols-1 items-start gap-3 border-b border-line-soft py-3 last:border-b-0 sm:grid-cols-[170px_1fr_1fr]">
                  <strong className="pt-3 text-[17px]">
                    {f.label}
                    {f.required && <span className="text-sm font-normal text-muted"> (needed)</span>}
                  </strong>
                  <SelectField
                    id={`col-${f.key}`}
                    label=""
                    ariaLabel={`Column for ${f.label}`}
                    options={[NOT_IN_FILE, ...sheet.headers]}
                    value={index === null ? NOT_IN_FILE : sheet.headers[index]}
                    onChange={(h) => onColumns({ ...columns, [f.key]: h === NOT_IN_FILE ? null : sheet.headers.indexOf(h) })}
                    error={error}
                  />
                  <span className="truncate pt-3 text-[15px] text-muted" title={index === null ? "" : sample[index]}>
                    {index === null ? "" : `e.g. ${sample[index] || "(empty)"}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
      <div className="flex min-w-0 flex-[2_1_300px] flex-col gap-5">
        <Card title="Dates without a year">
          <p className="m-0 text-base text-muted">
            Old dates like "Thu, 12 Nov" have no year. The year is worked out from the weekday. When the weekday is missing or fits
            more than one year, this year is used:
          </p>
          <SelectField id="fallback-year" label="Fallback year" options={years.map(String)} value={String(fallbackYear)} onChange={(y) => onFallbackYear(Number(y))} />
        </Card>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={next} className={`${mainButton} flex-[1_1_180px]`}>
            Check rows
          </button>
          <button type="button" onClick={onBack} className={`${plainButton} flex-[1_1_140px]`}>
            Choose another file
          </button>
        </div>
      </div>
    </div>
  );
}
