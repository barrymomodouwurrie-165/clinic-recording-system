import { Link, useParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import PaymentContent from "./PaymentContent";
import { allPatients, receptionUser, todayPatients, waitingCount } from "../../../data/sampleData";

export default function TakePayment() {
  const { id } = useParams();
  const patient = allPatients.find((p) => p.id === Number(id));
  const visit = todayPatients.find((p) => p.id === Number(id));

  return (
    <AppLayout role="reception" active="home" user={receptionUser} badges={{ home: waitingCount }}>
      {patient ? (
        <>
          <header>
            <h1 className="m-0 text-[32px] font-bold">Take payment</h1>
            <p className="mt-1 mb-0 text-[17px] text-muted">
              <strong className="text-ink">{patient.name}</strong> · {patient.clinicNo}
            </p>
          </header>
          <PaymentContent key={patient.id} patient={patient} todayExams={visit ? visit.exams : []} />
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
