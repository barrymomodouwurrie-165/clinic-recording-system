import { Link, useParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import ProfileContent from "./ProfileContent";
import { useClinicData } from "../../../store/clinicData";

export default function PatientProfile() {
  const { id } = useParams();
  const { patients, updatePatient, today } = useClinicData();
  const patient = patients.find((p) => p.id === Number(id));

  return (
    <AppLayout active="patients">
      {patient ? (
        <ProfileContent key={patient.id} patient={patient} today={today} onSave={updatePatient} />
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
