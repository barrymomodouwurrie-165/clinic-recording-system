import AppLayout from "../../../components/layout/AppLayout";
import DoctorFreeBanner from "./DoctorFreeBanner";
import QuickActions from "./QuickActions";
import PatientBoard from "./PatientBoard";
import TodaySummary from "./TodaySummary";
import { today } from "../../../data/sampleData";
import { useSession } from "../../../store/session";
import { useClinicData } from "../../../store/clinicData";
import { formatDalasi } from "../../../utils/money";

export default function ReceptionHome() {
  const { user } = useSession();
  const { board, payments, lastFinished, checkIn, sendToDoctor, today: todayDate } = useClinicData();

  const inStage = (stage) => board.filter((p) => p.stage === stage);
  const coming = inStage("coming");
  const waiting = inStage("waiting");
  const withDoctor = inStage("doctor");
  const readyToPay = inStage("pay");

  const isAdmin = user.role === "admin";
  const nextPatient = waiting[0];
  const doctorIsFree = withDoctor.length === 0;

  const paidToday = payments.filter((p) => p.date === todayDate);
  const paidPatients = new Set(paidToday.map((p) => p.patient)).size;
  const collected = paidToday.reduce((sum, p) => sum + p.amount, 0);

  return (
    <AppLayout active="home">
      <header>
        <div className="text-base text-muted">{today}</div>
        <h1 className="mt-1 mb-0 text-[32px] font-bold">{isAdmin ? "Clinic today" : `Good morning, ${user.name}`}</h1>
        {isAdmin && <p className="mt-1 mb-0 text-base text-muted">What is happening at the clinic today. Reception and the doctor handle the patients.</p>}
      </header>

      {!isAdmin && doctorIsFree && nextPatient && (
        <DoctorFreeBanner
          nextName={nextPatient.name}
          lastFinished={lastFinished}
          onSendNext={() => sendToDoctor(nextPatient.id)}
        />
      )}

      {!isAdmin && <QuickActions />}

      <PatientBoard
        coming={coming}
        waiting={waiting}
        withDoctor={withDoctor}
        readyToPay={readyToPay}
        onCheckIn={checkIn}
        readOnly={isAdmin}
      />

      <TodaySummary paidPatients={paidPatients} collected={formatDalasi(collected)} linked={!isAdmin} />
    </AppLayout>
  );
}
