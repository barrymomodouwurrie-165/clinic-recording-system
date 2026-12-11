import { Link } from "react-router-dom";

export default function ProfileHeader({ patient }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="m-0 text-[32px] font-bold">{patient.name}</h1>
          <span className="rounded-lg bg-grey-soft px-2.5 py-1 text-[15px] font-semibold text-muted">
            {patient.clinicNo}
          </span>
        </div>
        <div className="mt-1 text-base text-muted">
          {patient.phone} · Last visit {patient.lastVisit}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to={`/appointments?patient=${patient.id}`}
          className="flex min-h-13 items-center rounded-xl bg-teal px-6 text-[17px] font-bold text-white no-underline hover:bg-teal-dark"
        >
          Book appointment
        </Link>
        <Link
          to={`/patients/${patient.id}/history`}
          className="flex min-h-13 items-center rounded-xl border-2 border-doctor bg-white px-6 text-[17px] font-bold text-doctor no-underline hover:bg-doctor-soft"
        >
          Doctor view
        </Link>
      </div>
    </header>
  );
}
