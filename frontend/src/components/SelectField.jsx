export default function SelectField({ id, label, options, value, onChange, placeholder, error, ariaLabel }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-base font-semibold">
          {label}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        aria-invalid={error ? true : undefined}
        className={`min-h-13 cursor-pointer rounded-xl border-2 bg-white px-4 text-[17px] text-ink outline-none focus:border-teal ${
          error ? "border-owed" : "border-line"
        }`}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <div className="text-[15px] font-semibold text-owed">{error}</div>}
    </div>
  );
}
