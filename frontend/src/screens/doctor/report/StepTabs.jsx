export default function StepTabs({ steps, current, onSelect }) {
  return (
    <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 p-0">
      {steps.map((step, i) => {
        const selected = i === current;
        return (
          <li key={step.title}>
            <button
              type="button"
              aria-current={selected ? "step" : undefined}
              onClick={() => onSelect(i)}
              className={`flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 text-left ${
                selected ? "border-doctor bg-doctor text-white" : "border-line-soft bg-white text-ink hover:border-doctor"
              }`}
            >
              <span
                className={`flex size-9 shrink-0 items-center justify-center rounded-full text-base font-bold ${
                  selected ? "bg-white text-doctor" : "bg-doctor-soft text-doctor-dark"
                }`}
              >
                {i + 1}
              </span>
              <span className="flex flex-col">
                <span className="text-[17px] font-bold">{step.title}</span>
                {step.hint && <span className={`text-sm ${selected ? "text-[#d8e3f5]" : "text-muted"}`}>{step.hint}</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
