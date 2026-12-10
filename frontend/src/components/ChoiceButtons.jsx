export default function ChoiceButtons({ label, options, value, onChange }) {
  return (
    <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0">
      <legend className="mb-1.5 p-0 text-base font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option)}
              className={`min-h-13 min-w-28 cursor-pointer rounded-xl border-2 px-5 text-[17px] font-semibold ${
                selected
                  ? "border-teal bg-teal text-white"
                  : "border-line bg-white text-ink hover:border-teal"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
