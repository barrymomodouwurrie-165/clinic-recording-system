import { useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import SearchBox from "./SearchBox";
import PatientResultCard from "./PatientResultCard";
import { useSession } from "../../../store/session";
import { useClinicData } from "../../../store/clinicData";
import { isValidDate, parseDate } from "../../../utils/dates";
import { matchesPatient } from "../../../utils/patientSearch";

const visitTime = (p) => (isValidDate(p.lastVisit) ? parseDate(p.lastVisit).getTime() : 0);

export default function FindPatient() {
  const [search, setSearch] = useState("");
  const { user } = useSession();
  const { patients, board, checkIn } = useClinicData();

  const recentPatients = [...patients].sort((a, b) => visitTime(b) - visitTime(a)).slice(0, 6);
  const hasSearch = search.trim().length > 0;
  const results = hasSearch ? patients.filter((p) => matchesPatient(p, search)) : recentPatients;
  const stageOf = (id) => board.find((p) => p.id === id && p.stage !== "coming")?.stage || null;
  const title = hasSearch
    ? `${results.length} ${results.length === 1 ? "patient" : "patients"} found`
    : "Recent patients";

  return (
    <AppLayout active="patients">
      <header>
        <h1 className="m-0 text-[32px] font-bold">Find a patient</h1>
        <p className="mt-1 mb-0 text-base text-muted">
          Type a name, phone number or clinic number.
        </p>
      </header>

      <SearchBox value={search} onChange={setSearch} />

      {results.length > 0 && (
        <section aria-label={title} className="flex flex-col gap-3">
          <h2 className="m-0 text-[22px] font-bold">{title}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-3.5">
            {results.map((p) => (
              <PatientResultCard
                key={p.id}
                patient={p}
                stage={stageOf(p.id)}
                canCheckIn={user.role !== "doctor"}
                profileLink={user.role === "doctor" ? `/patients/${p.id}/history` : `/patients/${p.id}`}
                onCheckIn={checkIn}
              />
            ))}
          </div>
        </section>
      )}

      {hasSearch && results.length === 0 && user.role !== "doctor" && (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-line-soft bg-white p-6">
          <div className="text-[19px] font-bold">No patient found</div>
          <div className="text-base text-muted">
            Check the spelling, or add them if it is their first time at the clinic.
          </div>
          <Link
            to="/patients/new"
            className="flex min-h-[52px] items-center rounded-xl bg-teal px-6 text-base font-bold text-white no-underline hover:bg-teal-dark"
          >
            New patient
          </Link>
        </div>
      )}
    </AppLayout>
  );
}
