const steps = ["Upload", "Match columns", "Check and fix rows", "Import"];

export default function ImportSteps({ current }) {
  return (
    <ol aria-label="Import steps" className="m-0 flex list-none flex-wrap gap-2 p-0">
      {steps.map((label, i) => {
        const state = i < current ? "done" : i === current ? "now" : "later";
        return (
          <li
            key={label}
            aria-current={state === "now" ? "step" : undefined}
            className={`flex min-h-12 items-center gap-2.5 rounded-xl border-2 px-4 text-base font-bold ${
              state === "now"
                ? "border-role-admin bg-role-admin text-white"
                : state === "done"
                  ? "border-role-admin bg-white text-role-admin"
                  : "border-line bg-white text-muted"
            }`}
          >
            <span
              className={`flex size-7 items-center justify-center rounded-full text-sm ${
                state === "now" ? "bg-white text-role-admin" : state === "done" ? "bg-role-admin text-white" : "bg-grey-soft text-muted"
              }`}
            >
              {state === "done" ? "✓" : i + 1}
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
