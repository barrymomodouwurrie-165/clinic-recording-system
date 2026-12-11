export default function NumberBox({ id, label, unit, value, onChange, decimals = false }) {
  const clean = (text) => (decimals ? text.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1") : text.replace(/\D/g, ""));

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <div className="flex">
        <input
          id={id}
          inputMode={decimals ? "decimal" : "numeric"}
          maxLength={5}
          value={value}
          onChange={(e) => onChange(clean(e.target.value))}
          className="min-h-13 w-full min-w-0 rounded-l-xl border-2 border-line bg-white px-4 text-[17px] outline-none focus:border-doctor"
        />
        <span className="flex shrink-0 items-center rounded-r-xl border-2 border-l-0 border-line bg-grey-soft px-3 text-[15px] font-semibold text-muted">
          {unit}
        </span>
      </div>
    </div>
  );
}
