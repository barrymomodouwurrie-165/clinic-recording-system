import { useState } from "react";
import ProfileHeader from "./ProfileHeader";
import NotesAlert from "./NotesAlert";
import DetailsCard from "./DetailsCard";
import EditDetailsForm from "./EditDetailsForm";
import BalanceCard from "./BalanceCard";
import PregnancyCard from "./PregnancyCard";
import Timeline from "./Timeline";

export default function ProfileContent({ initialPatient, today }) {
  const [patient, setPatient] = useState(initialPatient);
  const [editing, setEditing] = useState(false);

  function saveDetails(updated) {
    setPatient(updated);
    setEditing(false);
  }

  return (
    <>
      <ProfileHeader patient={patient} />

      {patient.notes && <NotesAlert notes={patient.notes} />}

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
          {editing ? (
            <EditDetailsForm patient={patient} onSave={saveDetails} onCancel={() => setEditing(false)} />
          ) : (
            <DetailsCard patient={patient} onEdit={() => setEditing(true)} />
          )}
          <BalanceCard patientId={patient.id} balance={patient.balance} />
          {patient.pregnancy && <PregnancyCard pregnancy={patient.pregnancy} today={today} />}
        </div>
        <div className="min-w-0 flex-[2_1_400px]">
          <Timeline items={patient.timeline} />
        </div>
      </div>
    </>
  );
}
