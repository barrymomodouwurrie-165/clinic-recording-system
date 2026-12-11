import { Link } from "react-router-dom";

export default function DuplicateWarning({ patient }) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-2 rounded-2xl border-2 border-amber bg-amber-soft p-4 text-amber-dark"
    >
      <div className="text-[17px] font-bold">This patient may already be registered</div>
      <div className="text-[15px]">
        {patient.name} · {patient.phone} · {patient.clinicNo}{patient.lastVisit && ` · Last visit ${patient.lastVisit}`}
      </div>
      <Link
        to={`/patients/${patient.id}`}
        className="flex min-h-11 w-fit items-center rounded-xl bg-white px-4 text-base font-bold text-amber-dark no-underline"
      >
        Open their record instead
      </Link>
    </div>
  );
}
