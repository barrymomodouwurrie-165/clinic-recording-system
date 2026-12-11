import { Link, useParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import ProfileContent from "./ProfileContent";
import { allPatients, receptionUser, todayDate, waitingCount } from "../../../data/sampleData";

export default function PatientProfile() {
  const { id } = useParams();
  const patient = allPatients.find((p) => p.id === Number(id));

  return (
    <AppLayout role="reception" active="patients" user={receptionUser} badges={{ home: waitingCount }}>
      {patient ? (
        <ProfileContent key={patient.id} initialPatient={patient} today={todayDate} />
      ) : (
        <div className="flex flex-col items-start gap-3">
          <h1 className="m-0 text-[32px] font-bold">Patient not found</h1>
          <Link to="/patients" className="text-lg font-semibold text-teal">
            Back to Find a patient
          </Link>
        </div>
      )}
    </AppLayout>
  );
}
