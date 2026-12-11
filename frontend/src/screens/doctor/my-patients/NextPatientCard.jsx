import { useState } from "react";
import { Link } from "react-router-dom";
import ExamChooser from "./ExamChooser";
import { pregnancyFromLmp } from "../../../utils/pregnancy";

const pronoun = (patient) => (patient.sex === "Male" ? "him" : "her");

export default function NextPatientCard({ visit, patient, inRoom, today, onCallIn, onFinish, onExamsChange }) {
  const [triedToFinish, setTriedToFinish] = useState(false);

  if (!visit) {
    return (
      <section className="flex flex-col gap-2 rounded-2xl border-2 border-doctor-soft bg-white p-7">
        <h2 className="m-0 text-[24px] font-bold text-doctor-dark">Nobody is waiting</h2>
        <p className="m-0 text-[17px] text-muted">Reception will check in the next patient.</p>
      </section>
    );
  }

  const choosingExam = inRoom && visit.walkIn;
  const examMissing = visit.exams.length === 0;

  function finish() {
    setTriedToFinish(true);
    if (examMissing) return;
    onFinish();
  }

  const pregnancy = patient.pregnancy ? pregnancyFromLmp(patient.pregnancy.lmp, today) : null;
  const facts = [
    patient.sex,
    patient.age !== "" && patient.age != null ? `${patient.age} years` : "",
    patient.clinicNo,
  ].filter(Boolean);

  return (
    <section
      aria-label={inRoom ? "With you now" : "Next patient"}
      className={`flex flex-col gap-4 rounded-2xl p-7 ${inRoom ? "bg-doctor text-white" : "border-2 border-doctor bg-white"}`}
    >
      <div className={`text-sm font-bold uppercase tracking-widest ${inRoom ? "text-[#d8e3f5]" : "text-doctor"}`}>
        {inRoom ? "With you now" : "Next patient"}
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="m-0 text-[34px] font-bold">{patient.name}</h2>
        <div className={`text-[17px] ${inRoom ? "text-[#d8e3f5]" : "text-muted"}`}>{facts.join(" · ")}</div>
      </div>

      <div className="flex flex-wrap gap-3 text-[17px]">
        {!choosingExam && (
          <span className={`rounded-xl px-4 py-2 font-bold ${inRoom ? "bg-white/15" : "bg-doctor-soft text-doctor-dark"}`}>
            {examMissing ? "Walk-in — you choose the exam" : visit.exam}
          </span>
        )}
        {pregnancy && (
          <span className={`rounded-xl px-4 py-2 font-semibold ${inRoom ? "bg-white/15" : "bg-doctor-soft text-doctor-dark"}`}>
            {pregnancy.weeks} weeks {pregnancy.days} days pregnant
          </span>
        )}
        {!inRoom && visit.wait && (
          <span className="rounded-xl bg-amber-soft px-4 py-2 font-semibold text-amber-dark">Waiting {visit.wait}</span>
        )}
      </div>

      {patient.notes && (
        <div role="alert" className="rounded-xl border-2 border-owed bg-[#fdecea] px-4 py-3 text-owed">
          <div className="text-xs font-bold uppercase tracking-wider">Important notes</div>
          <div className="text-[17px] font-bold">{patient.notes}</div>
        </div>
      )}

      {choosingExam && (
        <ExamChooser
          chosen={visit.exams}
          onChange={onExamsChange}
          error={triedToFinish && examMissing ? "Choose the exam before sending to reception." : ""}
        />
      )}

      <div className="flex flex-wrap gap-3">
        {inRoom ? (
          <button
            type="button"
            onClick={finish}
            className="min-h-16 flex-[2_1_280px] cursor-pointer rounded-xl bg-white px-6 text-xl font-bold text-doctor hover:bg-doctor-soft"
          >
            Finished — send to reception to pay
          </button>
        ) : (
          <button
            type="button"
            onClick={onCallIn}
            className="min-h-16 flex-[2_1_280px] cursor-pointer rounded-xl bg-doctor px-6 text-xl font-bold text-white hover:bg-doctor-dark"
          >
            Call {pronoun(patient)} in
          </button>
        )}
        <Link
          to={`/patients/${patient.id}/history`}
          className={`flex min-h-16 flex-[1_1_180px] items-center justify-center rounded-xl border-2 px-5 text-lg font-bold no-underline ${
            inRoom ? "border-white/60 text-white hover:bg-white/10" : "border-line text-doctor hover:border-doctor"
          }`}
        >
          Patient history
        </Link>
      </div>
    </section>
  );
}
