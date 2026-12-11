import Card from "../../../components/Card";
import { formatDalasi } from "../../../utils/money";

export default function PaymentsTable({ payments }) {
  return (
    <Card title="Today's payments">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-base">
          <thead>
            <tr className="border-b-2 border-line-soft text-[15px] text-muted">
              <th className="py-2.5 pr-3 font-semibold">Time</th>
              <th className="py-2.5 pr-3 font-semibold">Patient</th>
              <th className="py-2.5 pr-3 font-semibold">Exam</th>
              <th className="py-2.5 pr-3 font-semibold">Method</th>
              <th className="py-2.5 pr-3 text-right font-semibold">Amount</th>
              <th className="py-2.5 pr-3 text-right font-semibold">Consultation</th>
              <th className="py-2.5 font-semibold">Taken by</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-b border-line-soft last:border-b-0">
                <td className="py-3 pr-3 text-muted">{p.time}</td>
                <td className="py-3 pr-3 font-semibold">{p.patient}</td>
                <td className="py-3 pr-3">{p.exams}</td>
                <td className="py-3 pr-3">
                  {p.method}
                  {p.reference && <span className="block text-sm text-muted">{p.reference}</span>}
                </td>
                <td className="py-3 pr-3 text-right font-bold">{formatDalasi(p.amount)}</td>
                <td className="py-3 pr-3 text-right text-doctor">
                  {p.consultation > 0 ? formatDalasi(p.consultation) : "—"}
                </td>
                <td className="py-3">{p.takenBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
