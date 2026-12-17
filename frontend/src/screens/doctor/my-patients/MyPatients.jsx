import TodayLabel from "../../../components/TodayLabel";
import useClock, { greeting } from "../../../utils/useClock";
import { useSession } from "../../../store/session";
import AppLayout from "../../../components/layout/AppLayout";
import NextPatientCard from "./NextPatientCard";
import PatientList from "./PatientList";
import SeenToday from "./SeenToday";
import { useClinicData } from "../../../store/clinicData";

export default function MyPatients() {
  const { user } = useSession();
  const now = useClock();
  const { board, patients, sendToDoctor, finishVisit, setVisitExams, today: todayDate } = useClinicData();

  const inStage = (stage) => board.filter((p) => p.stage === stage);
  const withDoctor = inStage("doctor")[0];
  const waiting = inStage("waiting");
  const coming = inStage("coming");
  const seen = board.filter((p) => p.stage === "pay" || p.stage === "done");

  const current = withDoctor || waiting[0];
  const stillWaiting = withDoctor ? waiting : waiting.slice(1);
  const details = (id) => patients.find((p) => p.id === id);

  return (
    <AppLayout active="home">
      <header>
        <TodayLabel />
        <h1 className="mt-1 mb-0 text-[32px] font-bold">{`${greeting(now)}, ${user.name}`}</h1>
      </header>

      <NextPatientCard
        key={current ? `${current.id}-${current.stage}` : "none"}
        visit={current}
        patient={current ? details(current.id) : null}
        inRoom={Boolean(withDoctor)}
        today={todayDate}
        onCallIn={() => sendToDoctor(current.id)}
        onFinish={() => finishVisit(current.id)}
        onExamsChange={(exams) => setVisitExams(current.id, exams)}
      />

      <div className="flex flex-wrap items-start gap-5">
        <div className="min-w-0 flex-[1_1_300px]">
          <PatientList
            title={withDoctor ? "Waiting" : "Also waiting"}
            empty="Nobody else is waiting."
            items={stillWaiting.map((p) => ({ id: p.id, name: p.name, exam: p.exam, right: p.wait }))}
            tone="amber"
          />
        </div>
        <div className="min-w-0 flex-[1_1_300px]">
          <PatientList
            title="Coming later"
            empty="No more bookings today."
            items={coming.map((p) => ({ id: p.id, name: p.name, exam: p.exam, right: p.time }))}
            tone="grey"
          />
        </div>
      </div>

      <SeenToday patients={seen} />
    </AppLayout>
  );
}
