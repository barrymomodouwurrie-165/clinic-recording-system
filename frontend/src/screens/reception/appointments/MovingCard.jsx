import Card from "../../../components/Card";

export default function MovingCard({ booking, fromLabel, onStop }) {
  return (
    <Card title="Move appointment" border="border-2 border-amber">
      <div className="flex flex-col gap-1 rounded-xl bg-amber-soft px-4 py-3 text-amber-dark">
        <strong className="text-[17px]">{booking.patient.name}</strong>
        <span className="text-[15px]">
          {booking.exam} · now {fromLabel}
        </span>
      </div>
      <div className="text-[17px] text-muted">
        Choose a new day, then tap a free time to move the appointment there.
      </div>
      <button
        type="button"
        onClick={onStop}
        className="min-h-13 cursor-pointer rounded-xl border-2 border-line bg-white text-base font-bold text-ink hover:border-teal"
      >
        Stop moving
      </button>
    </Card>
  );
}
