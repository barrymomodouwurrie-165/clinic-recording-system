import { useState } from "react";
import Card from "../../../components/Card";
import VitalTrend from "./VitalTrend";

const BLUE = "#257de0";
const ORANGE = "#f47230";

export default function VitalsCard({ vitals }) {
  const [showTable, setShowTable] = useState(false);
  const dates = vitals.map((v) => v.date);

  const toggle = vitals.length > 0 && (
    <button
      type="button"
      onClick={() => setShowTable(!showTable)}
      className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white px-4 text-base font-semibold text-doctor hover:border-doctor"
    >
      {showTable ? "Show trends" : "Show all readings"}
    </button>
  );

  return (
    <Card title="Vitals" action={toggle}>
      {vitals.length === 0 && <div className="text-base text-muted">No vitals recorded yet.</div>}

      {vitals.length > 0 && !showTable && (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
          <VitalTrend
            label="Blood pressure"
            unit="mmHg"
            dates={dates}
            series={[
              { name: "Top number", short: "Top", color: BLUE, values: vitals.map((v) => v.systolic) },
              { name: "Bottom number", short: "Bottom", color: ORANGE, values: vitals.map((v) => v.diastolic) },
            ]}
            format={([top, bottom]) => `${top}/${bottom}`}
          />
          <VitalTrend
            label="Weight"
            unit="kg"
            dates={dates}
            series={[{ name: "Weight", color: BLUE, values: vitals.map((v) => v.weight) }]}
            format={([w]) => `${w}`}
          />
          <VitalTrend
            label="Pulse"
            unit="beats a minute"
            dates={dates}
            series={[{ name: "Pulse", color: BLUE, values: vitals.map((v) => v.pulse) }]}
            format={([p]) => `${p}`}
          />
        </div>
      )}

      {vitals.length > 0 && showTable && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-base">
            <thead>
              <tr className="border-b-2 border-line-soft text-muted">
                <th className="py-2 pr-4 font-semibold">Date</th>
                <th className="py-2 pr-4 font-semibold">Blood pressure (mmHg)</th>
                <th className="py-2 pr-4 font-semibold">Weight (kg)</th>
                <th className="py-2 font-semibold">Pulse</th>
              </tr>
            </thead>
            <tbody>
              {[...vitals].reverse().map((v) => (
                <tr key={v.date} className="border-b border-line-soft last:border-b-0">
                  <td className="py-2.5 pr-4 font-semibold">{v.date}</td>
                  <td className="py-2.5 pr-4">{v.systolic}/{v.diastolic}</td>
                  <td className="py-2.5 pr-4">{v.weight}</td>
                  <td className="py-2.5">{v.pulse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
