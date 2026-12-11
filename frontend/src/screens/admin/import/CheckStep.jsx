import Card from "../../../components/Card";
import FixRow from "./FixRow";
import { mainButton, plainButton, smallButton } from "../settings/styles";

function Count({ label, value, hint, warn }) {
  return (
    <div className={`flex flex-col gap-0.5 rounded-xl px-4 py-3 ${warn ? "bg-owed-soft" : "bg-grey-soft"}`}>
      <span className="text-[15px] font-semibold text-muted">{label}</span>
      <strong className={`text-[28px] leading-tight ${warn ? "text-owed" : ""}`}>{value}</strong>
      {hint && <span className="text-sm text-muted">{hint}</span>}
    </div>
  );
}

export default function CheckStep({ checked, counts, today, onFix, onSkip, onUnskip, onBack, onImport }) {
  const problems = checked.filter((r) => r.problems.length && !r.skipped);
  const skipped = checked.filter((r) => r.skipped);
  const ready = checked.filter((r) => !r.problems.length && !r.skipped);
  const guessed = ready.filter((r) => r.record.guessedYear).length;

  return (
    <div className="flex flex-col gap-5">
      <section aria-label="Counts" className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3 rounded-2xl border border-line-soft bg-white p-5">
        <Count label="Rows in the file" value={checked.length} />
        <Count label="New patients" value={counts.added} hint="Get a new clinic number" />
        <Count label="Merged patients" value={counts.merged} hint="Rows joined to a patient already found" />
        <Count label="Problem rows" value={problems.length} hint={problems.length ? "Fix them or leave them out" : "None left"} warn={problems.length > 0} />
      </section>

      {problems.length > 0 && (
        <Card title={`Rows to fix (${problems.length})`}>
          <p className="m-0 text-base text-muted">Rows still to fix are left out of the import.</p>
          <ul className="m-0 flex list-none flex-col p-0">
            {problems.map((r) => (
              <FixRow key={r.line} row={r} today={today} onFix={(fix) => onFix(r.line, fix)} onSkip={() => onSkip(r.line)} />
            ))}
          </ul>
        </Card>
      )}

      {skipped.length > 0 && (
        <Card title={`Left out (${skipped.length})`}>
          <ul className="m-0 flex list-none flex-col p-0">
            {skipped.map((r) => (
              <li key={r.line} className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft py-2.5 last:border-b-0">
                <span className="text-base">
                  Row {r.line}: {r.record.name || "(no name)"}
                </span>
                <button type="button" onClick={() => onUnskip(r.line)} className={smallButton}>
                  Put back
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card title="Ready to import">
        <p className="m-0 text-base">
          <strong>{ready.length}</strong> rows will be added as patients, visits and payments.
          {guessed > 0 && ` ${guessed} dates had no year; the year was worked out.`}
          {" "}Old payments go into Reports. The doctor's fee is not known for old rows, so it is counted as clinic income.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onImport} disabled={!ready.length} className={`${mainButton} disabled:cursor-not-allowed disabled:opacity-50`}>
            Continue to import ({ready.length} rows)
          </button>
          <button type="button" onClick={onBack} className={plainButton}>
            Back to match columns
          </button>
        </div>
      </Card>
    </div>
  );
}
