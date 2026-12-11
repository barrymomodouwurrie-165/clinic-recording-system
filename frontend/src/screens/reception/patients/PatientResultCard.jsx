import { Link } from "react-router-dom";

const stageText = {
  waiting: "Checked in — waiting for doctor",
  doctor: "With the doctor now",
  pay: "Ready to pay",
  done: "Seen today",
};

export default function PatientResultCard({ patient, stage, canCheckIn, onCheckIn }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line-soft bg-white p-[18px] shadow-[0_1px_2px_rgba(20,32,29,0.08)]">
      <div className="flex items-start justify-between gap-2">
        <strong className="text-[19px]">{patient.name}</strong>
        <span className="rounded-lg bg-grey-soft px-2 py-0.5 text-sm font-semibold text-muted">
          {patient.clinicNo}
        </span>
      </div>

      <div className="flex flex-col gap-1 text-[15px] text-muted">
        <span>{patient.phone}</span>
        <span>{patient.lastVisit ? `Last visit: ${patient.lastVisit}` : "No visits yet"}</span>
      </div>

      {stage && (
        <div className="flex min-h-[52px] items-center justify-center rounded-xl bg-amber-soft text-base font-bold text-amber-dark">
          {stageText[stage]}
        </div>
      )}
      {!stage && canCheckIn && (
        <button
          type="button"
          onClick={() => onCheckIn(patient.id)}
          className="min-h-[52px] cursor-pointer rounded-xl bg-teal text-base font-bold text-white hover:bg-teal-dark"
        >
          Check in
        </button>
      )}

      <Link
        to={`/patients/${patient.id}`}
        className="flex min-h-11 items-center justify-center rounded-xl border-2 border-line text-base font-semibold text-teal no-underline hover:border-teal"
      >
        See profile
      </Link>
    </div>
  );
}
