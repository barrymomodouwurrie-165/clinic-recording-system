import Card from "../../../components/Card";
import { pregnancyFromLmp } from "../../../utils/pregnancy";

export default function PregnancyCard({ pregnancy, today }) {
  const { weeks, days, dueDate } = pregnancyFromLmp(pregnancy.lmp, today);

  const rows = [
    ["Last period (LMP)", pregnancy.lmp],
    ["Weeks pregnant", `${weeks} weeks ${days} days`],
    ["Due date", dueDate],
    ["Pregnancies (gravida)", pregnancy.gravida],
    ["Births (para)", pregnancy.para],
  ];

  return (
    <Card title="Pregnancy">
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-base">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="m-0 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
