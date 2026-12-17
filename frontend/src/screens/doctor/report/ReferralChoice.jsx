const options = [
  { value: "Referred", hint: "Scan and report only. No measurements." },
  { value: "Not referred", hint: "Measurements, vitals and the report." },
];

export default function ReferralChoice({ name, value, onChange }) {
  return (
    <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
      <legend className="mb-1 p-0 text-[19px] font-bold">Was {name} referred by a doctor or pharmacist?</legend>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={`flex min-h-20 cursor-pointer flex-col items-start justify-center gap-0.5 rounded-2xl border-2 px-5 py-3 text-left ${
                selected ? "border-doctor bg-doctor text-white" : "border-line bg-white text-ink hover:border-doctor"
              }`}
            >
              <span className="text-xl font-bold">{option.value}</span>
              <span className={`text-[15px] ${selected ? "text-[#d8e3f5]" : "text-muted"}`}>{option.hint}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
