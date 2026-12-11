const navButton =
  "min-h-13 cursor-pointer rounded-xl border-2 border-line bg-white px-5 text-base font-bold text-teal hover:border-teal disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line";

export default function WeekNav({ label, canGoBack, canGoForward, onBack, onForward }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button type="button" onClick={onBack} disabled={!canGoBack} className={navButton}>
        ‹ Previous week
      </button>
      <span className="text-[19px] font-bold">{label}</span>
      <button type="button" onClick={onForward} disabled={!canGoForward} className={navButton}>
        Next week ›
      </button>
    </div>
  );
}
