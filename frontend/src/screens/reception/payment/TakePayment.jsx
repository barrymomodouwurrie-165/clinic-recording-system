import { Link, useParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import PaymentContent from "./PaymentContent";
import { useClinicData } from "../../../store/clinicData";

export default function TakePayment() {
  const { id } = useParams();
  const { patients, board, recordPayment } = useClinicData();
  const patient = patients.find((p) => p.id === Number(id));
  const visit = board.find((p) => p.id === Number(id) && p.stage !== "done");

  return (
    <AppLayout active="home">
      {patient ? (
        <>
          <header>
            <h1 className="m-0 text-[32px] font-bold">Take payment</h1>
            <p className="mt-1 mb-0 text-[17px] text-muted">
              <strong className="text-ink">{patient.name}</strong> · {patient.clinicNo}
            </p>
          </header>
          <PaymentContent
            key={patient.id}
            patient={patient}
            todayExams={visit && visit.exams ? visit.exams : []}
            doctorReferral={visit?.report?.referred || ""}
            referredBy={visit?.report?.about?.referredBy?.trim() || ""}
            onRecord={(payment) => recordPayment(patient.id, payment)}
          />
        </>
      ) : (
        <div className="flex flex-col items-start gap-3">
          <h1 className="m-0 text-[32px] font-bold">Patient not found</h1>
          <Link to="/reception" className="text-lg font-semibold text-teal">
            Back to Home
          </Link>
        </div>
      )}
    </AppLayout>
  );
}
