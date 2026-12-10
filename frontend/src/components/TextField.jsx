export default function TextField({ id, label, type = "text", value, onChange, autoComplete }) {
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
        autoComplete={autoComplete}
        className="min-h-[52px] rounded-xl border-2 border-line bg-white px-4 text-[17px] text-ink outline-none focus:border-teal"
      />
    </div>
  );
}
