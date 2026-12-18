import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReportPage from "./ReportPage";
import SignaturePad from "./SignaturePad";
import { useClinicData } from "../../../../store/clinicData";
import { useSession } from "../../../../store/session";
import { ageGender, dayNumberId, reportDate, titleOf } from "./reportPrint";

const button = "flex min-h-12 cursor-pointer items-center rounded-xl border-2 px-5 text-base font-bold no-underline";

function Message({ title, text, patientId }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start gap-4 rounded-2xl border border-line-soft bg-white p-7">
      <h1 className="m-0 text-[24px] font-bold">{title}</h1>
      {text && <p className="m-0 text-[17px] text-muted">{text}</p>}
      <Link to={patientId ? `/patients/${patientId}/report` : "/doctor"} className={`${button} border-doctor bg-doctor text-white`}>
        Back
      </Link>
    </div>
  );
}

export default function PrintReport() {
  const { id } = useParams();
  const { user } = useSession();
  const { patients, board, today, signatures, saveSignature, removeSignature } = useClinicData();
  const [drawing, setDrawing] = useState(false);

  const patient = patients.find((p) => p.id === Number(id));
  const visits = board.filter((v) => v.stage !== "coming");
  const visit = visits.find((v) => v.id === Number(id));

  let content;
  if (!patient) {
    content = <Message title="Patient not found" />;
  } else if (!visit || !visit.reportDone || !visit.report) {
    content = (
      <Message
        title="No finished report to print"
        text={`Finish today's report for ${patient.name} first.`}
        patientId={patient.id}
      />
    );
  }

  if (content) {
    return <div className="min-h-screen bg-page p-6">{content}</div>;
  }

  const report = visit.report;
  const referred = report.referred === "Referred";
  const mySignature = signatures[user.id];
  const signature = signatures[visit.reportBy ?? user.id] || null;
  const header = {
    name: [titleOf(patient.sex), patient.name.toUpperCase()].filter(Boolean).join(" "),
    id: `MRID: ${dayNumberId(today, visits.indexOf(visit) + 1)}`,
    address: patient.area ? `-${patient.area}, The Gambia` : "-The Gambia",
    ageGender: ageGender(patient),
    medicalId: patient.clinicNo || "",
    referredBy: referred ? report.about?.referredBy?.trim() || "" : "",
    reportDate: reportDate(today, visit.reportTime),
  };

  return (
    <div className="min-h-screen bg-[#e5e9e8] print:bg-white">
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-3 shadow print:hidden">
        <Link to={`/patients/${patient.id}/report`} className={`${button} border-line bg-white text-doctor hover:border-doctor`}>
          ‹ Back
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          {mySignature ? (
            <>
              <button type="button" onClick={() => setDrawing(true)} className={`${button} border-line bg-white text-doctor hover:border-doctor`}>
                Change my signature
              </button>
              <button type="button" onClick={removeSignature} className={`${button} border-line bg-white text-owed hover:border-owed`}>
                Remove my signature
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setDrawing(true)} className={`${button} border-line bg-white text-doctor hover:border-doctor`}>
              Add my signature
            </button>
          )}
          <button type="button" onClick={() => window.print()} className={`${button} border-doctor bg-doctor text-white hover:bg-doctor-dark`}>
            Print / Save as PDF
          </button>
        </div>
      </div>

      {drawing && (
        <div className="mx-auto max-w-[8.5in] px-4 pt-5 print:hidden">
          <SignaturePad
            onSave={(image) => {
              saveSignature(image);
              setDrawing(false);
            }}
            onCancel={() => setDrawing(false)}
          />
        </div>
      )}

      <div className="flex flex-col gap-6 overflow-x-auto px-4 py-6 print:block print:p-0">
        {visit.exams.map((exam) => (
          <ReportPage key={exam} header={header} exam={exam} report={report.exams?.[exam] || {}} signature={signature} />
        ))}
      </div>
    </div>
  );
}
