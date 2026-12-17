export default function PhoneField({ id, label, value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <div
        className={`flex min-h-13 overflow-hidden rounded-xl border-2 bg-white focus-within:border-teal ${
          error ? "border-owed" : "border-line"
        }`}
      >
        <span className="flex items-center border-r-2 border-line bg-grey-soft px-4 text-[17px] font-semibold text-muted">
          +220 
        </span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          maxLength={9}
          placeholder="8********"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
          aria-invalid={error ? true : undefined}
          className="min-w-0 flex-1 px-4 text-[17px] text-ink outline-none placeholder:text-muted"
        />
      </div>
      {error && (
        <div className="text-[15px] font-semibold text-owed">{error}</div>
      )}
    </div>
  );
}
