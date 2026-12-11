import { useState } from "react";
import { Link } from "react-router-dom";
import { useClinicData } from "../../../store/clinicData";
import { matchesPatient } from "../../../utils/patientSearch";

export default function PatientPicker({ patient, onPick, error }) {
  const [search, setSearch] = useState("");
  const { patients } = useClinicData();
  const results = patients.filter((p) => matchesPatient(p, search)).slice(0, 5);

  if (patient) {
    return (
      <div className="flex flex-col gap-1.5">
        <span className="text-base font-semibold">Patient</span>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-teal bg-teal-soft px-4 py-3">
          <span className="flex flex-col">
            <strong className="text-[17px]">{patient.name}</strong>
            <span className="text-sm text-muted">
              {patient.phone} · {patient.clinicNo}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onPick(null)}
            className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-[15px] font-semibold text-teal"
          >
            Change
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="booking-patient" className="text-base font-semibold">
        Patient
      </label>
      <input
        id="booking-patient"
        type="search"
        placeholder="Name, phone or clinic number"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-invalid={error ? true : undefined}
        className={`min-h-13 rounded-xl border-2 bg-white px-4 text-[17px] outline-none placeholder:text-muted focus:border-teal ${
          error ? "border-owed" : "border-line"
        }`}
      />
      {error && <div className="text-[15px] font-semibold text-owed">{error}</div>}

      {results.length > 0 && (
        <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
          {results.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onPick(p)}
                className="flex min-h-13 w-full cursor-pointer flex-col justify-center rounded-xl border border-line-soft bg-white px-4 py-2 text-left hover:border-teal"
              >
                <strong className="text-base">{p.name}</strong>
                <span className="text-sm text-muted">
                  {p.phone} · {p.clinicNo}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {search.trim() && results.length === 0 && (
        <div className="text-[15px] text-muted">
          No patient found.{" "}
          <Link to="/patients/new" className="font-semibold text-teal">
            Add a new patient
          </Link>
        </div>
      )}
    </div>
  );
}
