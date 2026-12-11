import Card from "../../../components/Card";
import MoneyField from "../../../components/MoneyField";
import { formatDalasi } from "../../../utils/money";

function CountResult({ expected, counted }) {
  const difference = counted - expected;
  if (difference === 0) {
    return (
      <div className="rounded-xl bg-teal-soft px-4 py-3 text-[17px] font-bold text-teal-dark">
        The cash matches
      </div>
    );
  }
  return (
    <div className="rounded-xl border-2 border-owed bg-[#fdecea] px-4 py-3 text-[17px] font-bold text-owed">
      {difference < 0
        ? `${formatDalasi(-difference)} missing from the drawer`
        : `${formatDalasi(difference)} more than expected`}
    </div>
  );
}

export default function CashDrawerCheck({ cashTaken, doctorFees, expenses, counted, onCountedChange, error }) {
  const expected = cashTaken - doctorFees - expenses;
  const rows = [
    ["Cash taken today", formatDalasi(cashTaken), ""],
    ["Consultation fees given to the doctor", `− ${formatDalasi(doctorFees)}`, "text-doctor"],
    ["Expenses paid today", `− ${formatDalasi(expenses)}`, "text-amber-dark"],
  ];

  return (
    <Card title="Cash drawer check">
      <ul className="m-0 flex list-none flex-col p-0">
        {rows.map(([label, value, color]) => (
          <li key={label} className="flex items-center justify-between gap-3 py-1.5 text-[17px]">
            <span>{label}</span>
            <strong className={color}>{value}</strong>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-3 rounded-xl bg-grey-soft px-4 py-3">
        <span className="text-[17px] font-bold">Should be in the drawer</span>
        <strong className="text-[24px]">{formatDalasi(expected)}</strong>
      </div>
      <MoneyField
        id="cash-counted"
        label="Cash counted in the drawer"
        value={counted}
        onChange={onCountedChange}
        error={error}
      />
      {counted !== "" && <CountResult expected={expected} counted={Number(counted)} />}
    </Card>
  );
}
