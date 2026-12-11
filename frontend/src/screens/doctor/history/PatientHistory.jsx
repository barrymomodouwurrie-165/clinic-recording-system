import { Link, useParams } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import NotesCard from "./NotesCard";
import PregnancyDetails from "./PregnancyDetails";
import VitalsCard from "./VitalsCard";
import Timeline from "../../reception/profile/Timeline";
import { useSession } from "../../../store/session";
import { useClinicData } from "../../../store/clinicData";

const hereToday = ["waiting", "doctor", "pay", "done"];

export default function PatientHistory() {
  const { id } = useParams();
  const { user } = useSession();
  const { patients, board, updatePatient, today } = useClinicData();
  const patient = patients.find((p) => p.id === Number(id));
  const isDoctor = user.role === "doctor";

  if (!patient) {
    return (
      <AppLayout active={isDoctor ? "home" : "patients"}>
        <div className="flex flex-col items-start gap-3">
          <h1 className="m-0 text-[32px] font-bold">Patient not found</h1>
          <Link to={isDoctor ? "/doctor" : "/patients"} className="text-lg font-semibold text-teal">
            Back
          </Link>
        </div>
      </AppLayout>
    );
  }

  const visitToday = board.find((p) => p.id === patient.id && hereToday.includes(p.stage));
  const examsAndReports = patient.timeline.filter((t) => t.type === "visit" || t.type === "report");
  const facts = [patient.sex, patient.age !== "" && patient.age != null ? `${patient.age} years` : "", patient.phone].filter(Boolean);

  return (
    <AppLayout active={isDoctor ? "home" : "patients"}>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            to={isDoctor ? "/doctor" : `/patients/${patient.id}`}
            className="text-base font-semibold text-doctor"
          >
            {isDoctor ? "‹ Back to My patients" : "‹ Back to profile"}
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="m-0 text-[32px] font-bold">{patient.name}</h1>
            <span className="rounded-lg bg-grey-soft px-2.5 py-1 text-[15px] font-semibold text-muted">
              {patient.clinicNo}
            </span>
          </div>
          <div className="mt-1 text-base text-muted">{facts.join(" · ")}</div>
        </div>

        {isDoctor && visitToday && (
          <Link
            to={`/patients/${patient.id}/report`}
            className="flex min-h-14 items-center rounded-xl bg-doctor px-7 text-lg font-bold text-white no-underline hover:bg-doctor-dark"
          >
            Write today's report
          </Link>
        )}
      </header>

      <NotesCard
        key={`notes-${patient.notes}`}
        notes={patient.notes}
        canEdit={isDoctor}
        onSave={(notes) => updatePatient({ ...patient, notes })}
      />

      <VitalsCard vitals={patient.vitals || []} />

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
          <PregnancyDetails
            pregnancy={patient.pregnancy}
            sex={patient.sex}
            today={today}
            canEdit={isDoctor}
            onSave={(pregnancy) => updatePatient({ ...patient, pregnancy })}
          />
        </div>
        <div className="flex min-w-0 flex-[2_1_440px] flex-col gap-5">
          <Timeline items={examsAndReports} title="Past exams and reports" />
        </div>
      </div>
    </AppLayout>
  );
}
