import Card from "../../../components/Card";

export default function DetailsCard({ patient, onEdit }) {
  const rows = [
    ["Sex", patient.sex],
    ["Age", patient.age],
    ["Phone", patient.phone],
    ["Area", patient.area],
    ["Nationality", patient.nationality],
    ["Escort", patient.escort],
  ];

  return (
    <Card
      title="Details"
      action={
        <button
          type="button"
          onClick={onEdit}
          className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-base font-semibold text-teal hover:border-teal"
        >
          Edit details
        </button>
      }
    >
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-base">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="m-0 font-semibold">{value || "—"}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
