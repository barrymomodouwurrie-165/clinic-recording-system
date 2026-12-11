import { Link } from "react-router-dom";
import Icon from "../../../components/Icon";
import { formatDalasi } from "../../../utils/money";

export default function PaymentSaved({ name, received, method, reference, owed, consultationPaid }) {
  return (
    <div role="status" className="flex max-w-140 flex-col gap-4 rounded-2xl border border-line-soft bg-white p-7">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-full bg-teal text-white">
          <Icon name="check" size={26} />
        </span>
        <h2 className="m-0 text-[26px] font-bold">Payment saved</h2>
      </div>

      <div className="flex flex-col gap-1.5 text-[17px]">
        <div>
          <strong>{name}</strong> paid <strong>{formatDalasi(received)}</strong> by {method}
          {reference && ` (ref. ${reference})`}
        </div>
        {consultationPaid > 0 && (
          <div className="text-muted">
            Of this, {formatDalasi(consultationPaid)} is the consultation fee for the doctor.
          </div>
        )}
        {owed > 0 ? (
          <div className="font-bold text-owed">Still owes {formatDalasi(owed)}</div>
        ) : (
          <div className="font-bold text-teal-dark">No money owed</div>
        )}
      </div>

      <Link
        to="/reception"
        className="flex min-h-14 items-center justify-center rounded-xl bg-teal text-lg font-bold text-white no-underline hover:bg-teal-dark"
      >
        Back to Home
      </Link>
    </div>
  );
}
