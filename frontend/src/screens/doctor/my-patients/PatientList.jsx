import Card from "../../../components/Card";

const tones = {
  amber: "text-amber",
  grey: "text-muted",
};

export default function PatientList({ title, empty, items, tone }) {
  return (
    <Card title={title}>
      {items.length === 0 && <div className="text-base text-muted">{empty}</div>}
      <ul className="m-0 flex list-none flex-col p-0">
        {items.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 border-b border-line-soft py-3 last:border-b-0">
            <span className="flex flex-col">
              <strong className="text-[17px]">{p.name}</strong>
              <span className="text-[15px] text-muted">{p.exam}</span>
            </span>
            {p.right && <strong className={tones[tone]}>{p.right}</strong>}
          </li>
        ))}
      </ul>
    </Card>
  );
}
