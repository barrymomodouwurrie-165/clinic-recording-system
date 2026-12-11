import BookedSlot from "./BookedSlot";

export default function TimeSlots({ slots, bookingAt, selectedTime, moving, onSelect, onMove, onCancel }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {slots.map((time) => {
        const booking = bookingAt(time);
        if (booking) {
          return (
            <BookedSlot
              key={time}
              time={time}
              booking={booking}
              isMoving={moving?.id === booking.id}
              canChange={!moving}
              onMove={() => onMove(booking)}
              onCancel={() => onCancel(booking)}
            />
          );
        }

        const isSelected = time === selectedTime;
        let text = "Free — tap to book";
        if (moving) text = "Free — move here";
        else if (isSelected) text = "Booking this time…";

        return (
          <li key={time}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(time)}
              className={`flex min-h-16 w-full cursor-pointer items-center gap-4 rounded-xl border-2 px-4 text-left ${
                isSelected
                  ? "border-teal bg-teal-soft"
                  : moving
                    ? "border-dashed border-amber bg-white hover:bg-amber-soft"
                    : "border-dashed border-line bg-white hover:border-teal"
              }`}
            >
              <span className="w-20 text-[17px] font-bold">{time}</span>
              <span className={`text-[17px] font-semibold ${moving ? "text-amber-dark" : "text-teal"}`}>{text}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
