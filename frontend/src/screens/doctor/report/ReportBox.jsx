export default function ReportBox({ id, label, value, onChange, rows = 4, error, placeholder }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        className={`rounded-xl border-2 bg-white px-4 py-3 text-[17px] outline-none placeholder:text-muted focus:border-doctor ${
          error ? "border-owed" : "border-line"
        }`}
      />
      {error && <div className="text-[15px] font-semibold text-owed">{error}</div>}
    </div>
  );
}
