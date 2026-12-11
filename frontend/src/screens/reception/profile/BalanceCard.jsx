import { Link } from "react-router-dom";
import Card from "../../../components/Card";
import { formatDalasi } from "../../../utils/money";

export default function BalanceCard({ patientId, balance }) {
  if (balance <= 0) {
    return (
      <Card title="Balance">
        <div className="text-[17px] font-semibold text-teal-dark">No money owed</div>
      </Card>
    );
  }

  return (
    <Card title="Balance" border="border-2 border-owed">
      <div className="text-[17px]">
        Owes <strong className="text-[26px] text-owed">{formatDalasi(balance)}</strong>
      </div>
      <Link
        to={`/payment/${patientId}`}
        className="flex min-h-13 items-center justify-center rounded-xl bg-teal text-base font-bold text-white no-underline hover:bg-teal-dark"
      >
        Take payment
      </Link>
    </Card>
  );
}
