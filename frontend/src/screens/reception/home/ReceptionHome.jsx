import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import DoctorFreeBanner from "./DoctorFreeBanner";
import QuickActions from "./QuickActions";
import PatientBoard from "./PatientBoard";
import TodaySummary from "./TodaySummary";
import {
  today,
  receptionUser,
  todayPatients,
  lastFinishedPatient,
  todayTotals,
} from "../../../data/sampleData";

export default function ReceptionHome() {
  const [patients, setPatients] = useState(todayPatients);

  const inStage = (stage) => patients.filter((p) => p.stage === stage);
  const coming = inStage("coming");
  const waiting = inStage("waiting");
  const withDoctor = inStage("doctor");
  const readyToPay = inStage("pay");

  const nextPatient = waiting[0];
  const doctorIsFree = withDoctor.length === 0;

  function moveTo(id, stage) {
    setPatients((list) =>
      list.map((p) => (p.id === id ? { ...p, stage, wait: p.wait || "just now" } : p))
    );
  }

  return (
    <AppLayout role="reception" active="home" user={receptionUser} badges={{ home: waiting.length }}>
      <header>
        <div className="text-base text-muted">{today}</div>
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Good morning, {receptionUser}</h1>
      </header>

      {doctorIsFree && nextPatient && (
        <DoctorFreeBanner
          nextName={nextPatient.name}
          lastFinished={lastFinishedPatient}
          onSendNext={() => moveTo(nextPatient.id, "doctor")}
        />
      )}

      <QuickActions />

      <PatientBoard
        coming={coming}
        waiting={waiting}
        withDoctor={withDoctor}
        readyToPay={readyToPay}
        onCheckIn={(id) => moveTo(id, "waiting")}
      />

      <TodaySummary paidPatients={todayTotals.paidPatients} collected={todayTotals.collected} />
    </AppLayout>
  );
}
