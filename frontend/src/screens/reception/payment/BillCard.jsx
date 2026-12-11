import Card from "../../../components/Card";
import ChoiceButtons from "../../../components/ChoiceButtons";
import ExamRow from "./ExamRow";
import { formatDalasi } from "../../../utils/money";

export default function BillCard({
  exams,
  hasExams,
  referred,
  onReferredChange,
  consultationFee,
  earlierBalance,
  total,
  onPriceChange,
  showErrors,
  referredError,
  referredBy,
}) {
  return (
    <Card title="What they are paying for">
      {hasExams && (
        <div className="flex flex-col gap-1.5 rounded-xl bg-grey-soft p-4">
          <ChoiceButtons
            label="Referred by a doctor or pharmacist?"
            options={["Yes", "No"]}
            value={referred}
            onChange={onReferredChange}
          />
          {referredBy && (
            <div className="text-[15px] font-semibold text-doctor-dark">
              From the doctor's report: referred by {referredBy}
            </div>
          )}
          {referredError && <div className="text-[15px] font-semibold text-owed">{referredError}</div>}
        </div>
      )}

      <ul className="m-0 flex list-none flex-col p-0">
        {exams.map((exam, i) => (
          <ExamRow
            key={exam.name}
            exam={exam}
            onPriceChange={(price) => onPriceChange(i, price)}
            showError={showErrors}
          />
        ))}
        {consultationFee > 0 && (
          <li className="flex flex-wrap items-center justify-between gap-2 border-b border-line-soft py-3.5">
            <span className="flex flex-col">
              <span className="text-[17px] font-semibold">Consultation fee</span>
              <span className="text-sm text-muted">Not referred · goes to the doctor</span>
            </span>
            <span className="text-[19px] font-bold">{formatDalasi(consultationFee)}</span>
          </li>
        )}
        {earlierBalance > 0 && (
          <li className="flex flex-wrap items-center justify-between gap-2 py-3.5">
            <span className="text-[17px] font-semibold">Balance owed from before</span>
            <span className="text-[19px] font-bold text-owed">{formatDalasi(earlierBalance)}</span>
          </li>
        )}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-teal-soft px-4 py-3.5">
        <span className="text-[19px] font-bold text-teal-dark">Total due</span>
        <span className="text-[28px] font-bold text-teal-dark">{formatDalasi(total)}</span>
      </div>
    </Card>
  );
}
