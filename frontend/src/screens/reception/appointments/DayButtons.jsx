export default function DayButtons({ days, selected, today, bookedCount, onSelect }) {
  return (
    <div role="group" aria-label="Choose a day" className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2.5">
      {days.map((day) => {
        const isSelected = day.date === selected;
        return (
          <button
            key={day.date}
            type="button"
            aria-pressed={isSelected}
            disabled={!day.open}
            onClick={() => onSelect(day.date)}
            className={`flex min-h-18 flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-3 ${
              !day.open
                ? "cursor-not-allowed border-line-soft bg-grey-soft text-muted"
                : isSelected
                  ? "cursor-pointer border-teal bg-teal text-white"
                  : "cursor-pointer border-line bg-white text-ink hover:border-teal"
            }`}
          >
            <span className="text-[17px] font-bold">
              {day.date === today ? "Today" : day.name} {day.date.slice(0, 5)}
            </span>
            <span className={`text-sm ${isSelected ? "text-[#d3ece6]" : "text-muted"}`}>
              {day.open ? `${bookedCount(day.date)} booked` : "Can't book"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
