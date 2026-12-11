import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { currentDate, dayName, formatDate, parseDate } from "../utils/dates";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function monthCells(year, month) {
  const first = new Date(Date.UTC(year, month, 1));
  const blanks = (first.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells = Array(blanks).fill(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(Date.UTC(year, month, day)));
  return cells;
}

const monthNumber = (date) => date.getUTCFullYear() * 12 + date.getUTCMonth();

export default function DatePicker({ id, label, value, onChange, min, max, error }) {
  const minDate = min ? parseDate(min) : null;
  const maxDate = max ? parseDate(max) : null;
  const start = value ? parseDate(value) : maxDate || new Date();

  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ year: start.getUTCFullYear(), month: start.getUTCMonth() });
  const boxRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOnOutside(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    }
    function closeOnEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const viewNumber = view.year * 12 + view.month;
  const canGoBack = !minDate || viewNumber > monthNumber(minDate);
  const canGoForward = !maxDate || viewNumber < monthNumber(maxDate);

  function shiftMonth(step) {
    const next = viewNumber + step;
    setView({ year: Math.floor(next / 12), month: next % 12 });
  }

  function pick(date) {
    onChange(formatDate(date));
    setOpen(false);
  }

  const todayText = currentDate();
  const isAllowed = (date) => (!minDate || date >= minDate) && (!maxDate || date <= maxDate);

  return (
    <div ref={boxRef} className="relative flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={error ? true : undefined}
        onClick={() => setOpen(!open)}
        className={`flex min-h-13 cursor-pointer items-center justify-between gap-3 rounded-xl border-2 bg-white px-4 text-left text-[17px] text-ink ${
          error ? "border-owed" : open ? "border-teal" : "border-line hover:border-teal"
        }`}
      >
        <span className={value ? "" : "text-muted"}>
          {value ? `${value === todayText ? "Today, " : ""}${dayName(value)} ${value}` : "Choose a date"}
        </span>
        <Icon name="appointments" className="text-teal" />
      </button>
      {error && <div className="text-[15px] font-semibold text-owed">{error}</div>}

      {open && (
        <div
          role="dialog"
          aria-label={`Choose ${label.toLowerCase()}`}
          className="absolute top-full left-0 z-20 mt-2 w-full max-w-90 rounded-2xl border border-line-soft bg-white p-4 shadow-[0_8px_24px_rgba(20,32,29,0.15)]"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous month"
              disabled={!canGoBack}
              onClick={() => shiftMonth(-1)}
              className="size-11 cursor-pointer rounded-xl border-2 border-line bg-white text-xl font-bold text-teal disabled:cursor-not-allowed disabled:opacity-30"
            >
              ‹
            </button>
            <span className="text-[17px] font-bold">
              {MONTHS[view.month]} {view.year}
            </span>
            <button
              type="button"
              aria-label="Next month"
              disabled={!canGoForward}
              onClick={() => shiftMonth(1)}
              className="size-11 cursor-pointer rounded-xl border-2 border-line bg-white text-xl font-bold text-teal disabled:cursor-not-allowed disabled:opacity-30"
            >
              ›
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((d) => (
              <span key={d} className="py-1 text-xs font-bold text-muted">
                {d}
              </span>
            ))}
            {monthCells(view.year, view.month).map((date, i) => {
              if (!date) return <span key={`blank-${i}`} />;
              const text = formatDate(date);
              const allowed = isAllowed(date);
              const selected = text === value;
              const isToday = text === todayText;
              return (
                <button
                  key={text}
                  type="button"
                  disabled={!allowed}
                  aria-pressed={selected}
                  aria-label={`${isToday ? "Today, " : ""}${dayName(text)} ${text}`}
                  onClick={() => pick(date)}
                  className={`flex h-11 items-center justify-center rounded-lg text-base font-semibold ${
                    selected
                      ? "cursor-pointer bg-teal text-white"
                      : allowed
                        ? `cursor-pointer text-ink hover:bg-teal-soft ${isToday ? "border-2 border-teal text-teal" : ""}`
                        : "cursor-not-allowed text-line"
                  }`}
                >
                  {date.getUTCDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
