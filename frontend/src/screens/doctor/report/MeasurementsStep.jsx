import NumberBox from "./NumberBox";

function bmiOf(weight, height) {
  const kg = Number(weight);
  const metres = Number(height) / 100;
  if (!kg || !metres) return null;
  return (kg / (metres * metres)).toFixed(1);
}

export default function MeasurementsStep({ measurements, onChange }) {
  const set = (field) => (value) => onChange({ ...measurements, [field]: value });
  const bmi = bmiOf(measurements.weight, measurements.height);

  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-base text-muted">All of these are optional. Leave a box empty if it was not measured.</p>

      <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
        <legend className="mb-1.5 p-0 text-base font-semibold">Blood pressure</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
          <NumberBox id="bp-top" label="Top number" unit="mmHg" value={measurements.systolic || ""} onChange={set("systolic")} />
          <NumberBox id="bp-bottom" label="Bottom number" unit="mmHg" value={measurements.diastolic || ""} onChange={set("diastolic")} />
        </div>
      </fieldset>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <NumberBox id="weight" label="Weight" unit="kg" decimals value={measurements.weight || ""} onChange={set("weight")} />
        <NumberBox id="height" label="Height" unit="cm" value={measurements.height || ""} onChange={set("height")} />
        <NumberBox id="pulse" label="Pulse" unit="a minute" value={measurements.pulse || ""} onChange={set("pulse")} />
      </div>

      <div className="flex items-center justify-between rounded-xl bg-doctor-soft px-4 py-3 text-doctor-dark">
        <span className="text-base font-semibold">BMI (worked out automatically)</span>
        <strong className="text-[19px]">{bmi || "—"}</strong>
      </div>
    </div>
  );
}
