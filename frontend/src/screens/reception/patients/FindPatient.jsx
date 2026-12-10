import { useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "../../../components/layout/AppLayout";
import SearchBox from "./SearchBox";
import PatientResultCard from "./PatientResultCard";
import { allPatients, receptionUser, waitingCount } from "../../../data/sampleData";

function matches(patient, search) {
  const text = search.trim().toLowerCase();
  const digits = text.replace(/\D/g, "");
  if (patient.name.toLowerCase().includes(text)) return true;
  if (patient.clinicNo.toLowerCase().includes(text)) return true;
  return digits.length > 0 && patient.phone.replace(/\D/g, "").includes(digits);
}

function dateValue(ddmmyyyy) {
  const [day, month, year] = ddmmyyyy.split("/");
  return Number(year + month + day);
}

const recentPatients = [...allPatients]
  .sort((a, b) => dateValue(b.lastVisit) - dateValue(a.lastVisit))
  .slice(0, 6);

export default function FindPatient() {
  const [search, setSearch] = useState("");
  const [checkedIn, setCheckedIn] = useState([]);

  const hasSearch = search.trim().length > 0;
  const results = hasSearch ? allPatients.filter((p) => matches(p, search)) : recentPatients;
  const title = hasSearch
    ? `${results.length} ${results.length === 1 ? "patient" : "patients"} found`
    : "Recent patients";

  return (
    <AppLayout
      role="reception"
      active="patients"
      user={receptionUser}
      badges={{ home: waitingCount + checkedIn.length }}
    >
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
                checkedIn={checkedIn.includes(p.id)}
                onCheckIn={(id) => setCheckedIn((list) => [...list, id])}
              />
            ))}
          </div>
        </section>
      )}

      {hasSearch && results.length === 0 && (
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
