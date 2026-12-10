export default function TextField({ id, label, type = "text", value, onChange, error, ...inputProps }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        className={`min-h-13 rounded-xl border-2 bg-white px-4 text-[17px] text-ink outline-none placeholder:text-muted focus:border-teal ${
          error ? "border-owed" : "border-line"
        }`}
        {...inputProps}
      />
      {error && <div className="text-[15px] font-semibold text-owed">{error}</div>}
    </div>
  );
}
