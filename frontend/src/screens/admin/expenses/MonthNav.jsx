const navButton =
  "min-h-13 cursor-pointer rounded-xl border-2 border-line bg-white px-5 text-base font-bold text-role-admin hover:border-role-admin disabled:cursor-not-allowed disabled:opacity-40";

export default function MonthNav({ label, canGoBack, canGoForward, onBack, onForward }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button type="button" disabled={!canGoBack} onClick={onBack} className={navButton}>
        ‹ Previous month
      </button>
      <h2 className="m-0 text-[22px] font-bold">{label}</h2>
      <button type="button" disabled={!canGoForward} onClick={onForward} className={navButton}>
        Next month ›
      </button>
    </div>
  );
}
