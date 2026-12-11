import { useState } from "react";
import { Link } from "react-router-dom";

const smallButton = "min-h-11 cursor-pointer rounded-xl border-2 px-4 text-[15px] font-bold";

export default function BookedSlot({ time, booking, isMoving, canChange, onMove, onCancel }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <li
      className={`flex min-h-16 flex-col gap-2.5 rounded-xl border-2 px-4 py-2.5 ${
        isMoving ? "border-amber bg-amber-soft" : "border-line-soft bg-grey-soft"
      }`}
    >
      <div className="flex flex-wrap items-center gap-4">
        <span className="w-20 text-[17px] font-bold">{time}</span>
        <span className="flex flex-1 flex-col">
          <Link to={`/patients/${booking.patient.id}`} className="text-[17px] font-bold text-ink">
            {booking.patient.name}
          </Link>
          <span className="text-[15px] text-muted">{booking.exam}</span>
        </span>
        {isMoving && <span className="text-sm font-bold text-amber-dark">Moving…</span>}
        {canChange && !confirming && (
          <div className="flex gap-2">
            <button type="button" onClick={onMove} className={`${smallButton} border-line bg-white text-teal hover:border-teal`}>
              Move
            </button>
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className={`${smallButton} border-line bg-white text-owed hover:border-owed`}
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {confirming && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-owed bg-white px-4 py-3">
          <span className="flex-1 text-base font-semibold text-owed">Cancel this booking?</span>
          <button
            type="button"
            onClick={onCancel}
            className={`${smallButton} border-owed bg-owed text-white`}
          >
            Yes, cancel it
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className={`${smallButton} border-line bg-white text-ink`}
          >
            Keep it
          </button>
        </div>
      )}
    </li>
  );
}
