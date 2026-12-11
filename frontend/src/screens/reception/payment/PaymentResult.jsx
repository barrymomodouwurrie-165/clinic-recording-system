import { formatDalasi } from "../../../utils/money";

export default function PaymentResult({ total, received }) {
  if (received === 0) return null;

  if (received < total) {
    return (
      <div className="rounded-xl border-2 border-owed bg-[#fdecea] px-4 py-3 text-[17px] font-bold text-owed">
        {formatDalasi(total - received)} will be saved as owed
      </div>
    );
  }

  if (received > total) {
    return (
      <div className="rounded-xl bg-amber-soft px-4 py-3 text-[17px] font-bold text-amber-dark">
        Give back change: {formatDalasi(received - total)}
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-teal-soft px-4 py-3 text-[17px] font-bold text-teal-dark">
      Fully paid
    </div>
  );
}
