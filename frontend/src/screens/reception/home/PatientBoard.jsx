import { Link } from "react-router-dom";
import BoardColumn from "./BoardColumn";
import { formatDalasi } from "../../../utils/money";
import PatientCard from "./PatientCard";

const bigButton =
  "flex min-h-[52px] cursor-pointer items-center justify-center rounded-xl bg-teal px-3.5 text-base font-bold text-white no-underline hover:bg-teal-dark";

export default function PatientBoard({ coming, waiting, withDoctor, readyToPay, onCheckIn, readOnly = false }) {
  return (
    <section aria-label="Today's patients" className="flex flex-col gap-3">
      <h2 className="m-0 text-[22px] font-bold">Today's patients</h2>

      <div className="flex flex-wrap items-start gap-3.5">
        <BoardColumn number={1} title="Coming later" tone="grey">
          {coming.map((p) => (
            <PatientCard key={p.id} name={p.name} right={p.time} exam={p.exam}>
              {!readOnly && (
                <button type="button" className={bigButton} onClick={() => onCheckIn(p.id)}>
                  Arrived — check in
                </button>
              )}
            </PatientCard>
          ))}
        </BoardColumn>

        <BoardColumn number={2} title="Waiting for doctor" tone="amber">
          {waiting.map((p, i) => (
            <PatientCard
              key={p.id}
              name={`${i + 1}. ${p.name}`}
              right={p.wait}
              rightClass="text-amber"
              exam={p.exam}
            >
              <div className="text-sm font-semibold text-doctor">Shown on the doctor's screen</div>
            </PatientCard>
          ))}
        </BoardColumn>

        <BoardColumn number={3} title="With doctor" tone="blue">
          {withDoctor.map((p) => (
            <PatientCard key={p.id} name={p.name} exam={p.exam}>
              <div className="text-sm font-semibold text-doctor">Scan in progress</div>
            </PatientCard>
          ))}
          {withDoctor.length === 0 && (
            <div className="px-1 py-2 text-[15px] text-doctor-dark">Nobody — the doctor is free.</div>
          )}
        </BoardColumn>

        <BoardColumn number={4} title="Ready to pay" tone="teal">
          {readyToPay.map((p) => (
            <PatientCard key={p.id} name={p.name} right={p.due > 0 ? formatDalasi(p.due) : ""} rightClass="text-owed" exam={p.exam}>
              {!readOnly && (
                <Link to={`/payment/${p.id}`} className={bigButton}>
                  Take payment
                </Link>
              )}
            </PatientCard>
          ))}
        </BoardColumn>
      </div>
    </section>
  );
}
