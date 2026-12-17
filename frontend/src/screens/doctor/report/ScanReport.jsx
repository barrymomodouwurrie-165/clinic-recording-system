import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/Card";
import Icon from "../../../components/Icon";
import StepTabs from "./StepTabs";
import MeasurementsStep from "./MeasurementsStep";
import AboutVisitStep from "./AboutVisitStep";
import ExamReportStep from "./ExamReportStep";
import ReferralChoice from "./ReferralChoice";
import { useClinicData } from "../../../store/clinicData";

const allSteps = [
  { id: "measurements", title: "Measurements", hint: "Optional" },
  { id: "about", title: "About the visit", hint: "Last period, history" },
  { id: "exams", title: "Scan report", hint: "One tab per exam" },
];

const stepsFor = (referred) => (referred === "Referred" ? allSteps.filter((s) => s.id !== "measurements") : allSteps);

const startingReferral = (report) => (report.referred ? report.referred : report.about?.referredBy?.trim() ? "Referred" : "");

const pronoun = (patient) => (patient.sex === "Male" ? "him" : "her");

function Notice({ title, text, printTo }) {
  return (
    <div className="flex flex-col items-start gap-4 rounded-2xl border border-line-soft bg-white p-7">
      <h2 className="m-0 text-[24px] font-bold">{title}</h2>
      {text && <p className="m-0 text-[17px] text-muted">{text}</p>}
      <div className="flex flex-wrap gap-3">
        {printTo && (
          <Link
            to={printTo}
            className="flex min-h-14 items-center rounded-xl bg-doctor px-6 text-lg font-bold text-white no-underline hover:bg-doctor-dark"
          >
            Print report
          </Link>
        )}
        <Link
          to="/doctor"
          className={`flex min-h-14 items-center rounded-xl px-6 text-lg font-bold no-underline ${
            printTo ? "border-2 border-line bg-white text-doctor hover:border-doctor" : "bg-doctor text-white hover:bg-doctor-dark"
          }`}
        >
          Back to My patients
        </Link>
      </div>
    </div>
  );
}

function Finished({ name, sentToPay, printTo }) {
  return (
    <div role="status" className="flex flex-col items-start gap-4 rounded-2xl bg-doctor p-7 text-white">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-full bg-white text-doctor">
          <Icon name="check" size={26} />
        </span>
        <h2 className="m-0 text-[26px] font-bold">Report finished</h2>
      </div>
      <p className="m-0 text-[17px] text-[#d8e3f5]">
        {sentToPay ? `${name} is sent to reception to pay.` : `The report for ${name} is saved.`}
      </p>
      <div className="flex flex-wrap gap-3">
        <Link to={printTo} className="flex min-h-14 items-center rounded-xl bg-white px-6 text-lg font-bold text-doctor no-underline">
          Print report
        </Link>
        <Link
          to="/doctor"
          className="flex min-h-14 items-center rounded-xl border-2 border-white/60 px-6 text-lg font-bold text-white no-underline hover:bg-white/10"
        >
          Back to My patients
        </Link>
      </div>
    </div>
  );
}

function ReportForm({ patient, visit, today, onSave, onExamsChange, onFinish }) {
  const [report, setReport] = useState(() =>
    visit.report
      ? { ...visit.report, referred: startingReferral(visit.report) }
      : {
          referred: "",
          measurements: {},
          about: { lmp: patient.pregnancy?.lmp || "", referredBy: "", history: "" },
          exams: {},
        }
  );
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(Boolean(visit.report));
  const [triedToFinish, setTriedToFinish] = useState(false);

  function update(part, value) {
    const next = { ...report, [part]: value };
    setReport(next);
    onSave(next);
    setSaved(true);
  }

  const steps = stepsFor(report.referred);
  const stepId = steps[step].id;
  const lastStep = steps.length - 1;

  function chooseReferral(referred) {
    if (referred === report.referred) return;
    update("referred", referred);
    setStep(0);
  }

  const noExam = visit.exams.length === 0;
  const problems = noExam || visit.exams.some((name) => !(report.exams[name]?.conclusion || "").trim());
  const sendsToPay = visit.stage === "doctor";

  function finish() {
    setTriedToFinish(true);
    if (problems) {
      setStep(lastStep);
      return;
    }
    onFinish(sendsToPay);
  }

  if (!report.referred) {
    return (
      <Card>
        <ReferralChoice name={patient.name} value="" onChange={chooseReferral} />
      </Card>
    );
  }

  return (
    <>
      <Card>
        <ReferralChoice name={patient.name} value={report.referred} onChange={chooseReferral} />
      </Card>

      <StepTabs steps={steps} current={step} onSelect={setStep} />

      <Card
        title={`${step + 1}. ${steps[step].title}`}
        action={
          <span className="flex items-center gap-2 text-[15px] font-semibold text-muted">
            {saved && <Icon name="check" size={18} className="text-teal" />}
            {saved ? "Saved" : "Saves as you type"}
          </span>
        }
      >
        {stepId === "measurements" && (
          <MeasurementsStep measurements={report.measurements} onChange={(value) => update("measurements", value)} />
        )}
        {stepId === "about" && (
          <AboutVisitStep
            about={report.about}
            sex={patient.sex}
            today={today}
            referred={report.referred === "Referred"}
            onChange={(value) => update("about", value)}
          />
        )}
        {stepId === "exams" && (
          <ExamReportStep
            exams={visit.exams}
            walkIn={visit.walkIn}
            canChooseExams={sendsToPay}
            reports={report.exams}
            onExamsChange={onExamsChange}
            onChange={(value) => update("exams", value)}
            showErrors={triedToFinish}
          />
        )}
      </Card>

      <div className="flex flex-wrap gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="min-h-14 flex-[1_1_140px] cursor-pointer rounded-xl border-2 border-line bg-white px-6 text-lg font-bold text-ink hover:border-doctor"
          >
            ‹ Back
          </button>
        )}
        {step < lastStep && (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="min-h-14 flex-[1_1_140px] cursor-pointer rounded-xl border-2 border-doctor bg-white px-6 text-lg font-bold text-doctor hover:bg-doctor-soft"
          >
            Next ›
          </button>
        )}
        {step === lastStep && (
          <button
            type="button"
            onClick={finish}
            className="min-h-16 flex-[2_1_320px] cursor-pointer rounded-xl bg-doctor px-6 text-xl font-bold text-white hover:bg-doctor-dark"
          >
            {sendsToPay ? "Finished — send to reception to pay" : "Finish report"}
          </button>
        )}
      </div>
      {triedToFinish && problems && (
        <div role="alert" className="text-[17px] font-semibold text-owed">
          {noExam ? "Choose the exam first." : "Write the impression for every exam before finishing."}
        </div>
      )}
    </>
  );
}

export default function ScanReport() {
  const { id } = useParams();
  const { patients, board, saveReport, setVisitExams, finishReport, today } = useClinicData();
  const [finished, setFinished] = useState(null);
  const patient = patients.find((p) => p.id === Number(id));
  const visit = board.find((p) => p.id === Number(id) && p.stage !== "coming");

  function finish(sentToPay) {
    finishReport(patient.id);
    setFinished({ sentToPay });
  }

  let content;
  if (!patient) {
    content = <Notice title="Patient not found" />;
  } else if (finished) {
    content = <Finished name={patient.name} sentToPay={finished.sentToPay} printTo={`/patients/${patient.id}/report/print`} />;
  } else if (!visit) {
    content = <Notice title="No visit today" text={`${patient.name} has not been checked in today.`} />;
  } else if (visit.stage === "waiting") {
    content = <Notice title={`${patient.name} is still waiting`} text={`Call ${pronoun(patient)} in from My patients first.`} />;
  } else if (visit.reportDone) {
    content = (
      <Notice
        title="Report already finished"
        text={`Today's report for ${patient.name} is saved.`}
        printTo={visit.report ? `/patients/${patient.id}/report/print` : ""}
      />
    );
  } else {
    content = (
      <ReportForm
        patient={patient}
        visit={visit}
        today={today}
        onSave={(report) => saveReport(patient.id, report)}
        onExamsChange={(exams) => setVisitExams(patient.id, exams)}
        onFinish={finish}
      />
    );
  }

  return (
    <AppLayout active="home">
      {patient && (
        <header className="flex flex-col gap-1">
          <Link to={`/patients/${patient.id}/history`} className="text-base font-semibold text-doctor">
            ‹ Patient history
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="m-0 text-[32px] font-bold">Scan report — {patient.name}</h1>
            <span className="rounded-lg bg-grey-soft px-2.5 py-1 text-[15px] font-semibold text-muted">{patient.clinicNo}</span>
          </div>
          {patient.notes && (
            <div role="alert" className="mt-2 rounded-xl border-2 border-owed bg-[#fdecea] px-4 py-2.5 text-[17px] font-bold text-owed">
              {patient.notes}
            </div>
          )}
        </header>
      )}
      {content}
    </AppLayout>
  );
}
