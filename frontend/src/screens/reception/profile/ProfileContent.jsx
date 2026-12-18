import { useState } from "react";
import ProfileHeader from "./ProfileHeader";
import DetailsCard from "./DetailsCard";
import EditDetailsForm from "./EditDetailsForm";
import BalanceCard from "./BalanceCard";
import Timeline from "./Timeline";

export default function ProfileContent({ patient, onSave }) {
  const [editing, setEditing] = useState(false);

  function saveDetails(updated) {
    onSave(updated);
    setEditing(false);
  }

  return (
    <>
      <ProfileHeader patient={patient} />

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
          {editing ? (
            <EditDetailsForm patient={patient} onSave={saveDetails} onCancel={() => setEditing(false)} />
          ) : (
            <DetailsCard patient={patient} onEdit={() => setEditing(true)} />
          )}
          <BalanceCard patientId={patient.id} balance={patient.balance} />
        </div>
        <div className="min-w-0 flex-[2_1_400px]">
          <Timeline items={patient.timeline.filter((t) => t.type !== "report")} title="Visits and payments" />
        </div>
      </div>
    </>
  );
}
