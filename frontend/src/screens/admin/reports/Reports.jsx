import TodayLabel from "../../../components/TodayLabel";
import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/Card";
import MonthNav from "../expenses/MonthNav";
import MonthlyBars from "./MonthlyBars";
import RankedBars from "./RankedBars";
import ReportTable from "./ReportTable";
import SummaryTiles from "./SummaryTiles";
import { useClinicData } from "../../../store/clinicData";
import { formatDalasi } from "../../../utils/money";
import {
  downloadCsv,
  examsByType,
  expensesByCategory,
  lastMonths,
  monthLabel,
  monthTotals,
  shortMonth,
} from "./reportData";

const BLUE = "#257de0";
const ORANGE = "#f47230";
const AQUA = "#00b894";

const reportTypes = [
  { id: "income", label: "Income vs expenses" },
  { id: "exams", label: "Exams by type" },
  { id: "patients", label: "New vs returning patients" },
  { id: "methods", label: "Income by method" },
  { id: "categories", label: "Expenses by category" },
];

const money = (v) => formatDalasi(v);
const moneyAxis = (v) => (v >= 1000 ? `D${v / 1000}k` : `D${v}`);
const count = (v) => `${v}`;

export default function Reports() {
  const { payments, expenses, today: todayDate } = useClinicData();
  const months = lastMonths(todayDate);
  const [type, setType] = useState("income");
  const [selected, setSelected] = useState(months.length - 1);

  const totals = months.map((m) => monthTotals(payments, expenses, m));
  const month = months[selected];
  const isCurrent = selected === months.length - 1;
  const label = `${monthLabel(month)}${isCurrent ? " (so far)" : ""}`;
  const shortLabels = months.map(shortMonth);
  const fullLabels = months.map(monthLabel);
  const monthRows = (fields) => totals.map((t) => ({ ...fields(t), month: monthLabel(t.month) }));

  const reports = {
    income: {
      series: [
        { name: "Clinic income", color: BLUE, values: totals.map((t) => t.income) },
        { name: "Expenses", color: ORANGE, values: totals.map((t) => t.expenses) },
      ],
      format: money,
      axis: moneyAxis,
      tableTitle: "Monthly summary",
      columns: [
        { key: "month", label: "Month" },
        { key: "collected", label: "Money collected", format: money },
        { key: "doctorFees", label: "Doctor's fees", format: money },
        { key: "income", label: "Clinic income", format: money },
        { key: "expenses", label: "Expenses", format: money },
        { key: "expensesCash", label: "From Cash", format: money },
        { key: "expensesWave", label: "From Wave", format: money },
        { key: "expensesBank", label: "From Bank", format: money },
        { key: "leftOver", label: "Left over", format: money },
      ],
      rows: monthRows((t) => t),
      monthly: true,
    },
    exams: {
      series: [{ name: "Exams done", color: BLUE, values: totals.map((t) => t.exams) }],
      format: count,
      axis: count,
      tableTitle: `Exams in ${label}`,
      columns: [
        { key: "label", label: "Exam" },
        { key: "value", label: "Number done" },
      ],
      rows: examsByType(payments, month),
      ranked: { format: count, empty: "No exams this month." },
    },
    patients: {
      series: [
        { name: "New patients", color: BLUE, values: totals.map((t) => t.newPatients) },
        { name: "Returning patients", color: ORANGE, values: totals.map((t) => t.returning) },
      ],
      format: count,
      axis: count,
      tableTitle: "Patients each month",
      columns: [
        { key: "month", label: "Month" },
        { key: "newPatients", label: "New" },
        { key: "returning", label: "Returning" },
        { key: "total", label: "Total visits" },
      ],
      rows: monthRows((t) => ({ newPatients: t.newPatients, returning: t.returning, total: t.newPatients + t.returning })),
      monthly: true,
    },
    methods: {
      series: [
        { name: "Cash", color: BLUE, values: totals.map((t) => t.cash) },
        { name: "Wave", color: ORANGE, values: totals.map((t) => t.wave) },
        { name: "Bank", color: AQUA, values: totals.map((t) => t.bank) },
      ],
      format: money,
      axis: moneyAxis,
      tableTitle: "Money collected by payment method",
      columns: [
        { key: "month", label: "Month" },
        { key: "cash", label: "Cash", format: money },
        { key: "wave", label: "Wave", format: money },
        { key: "bank", label: "Bank", format: money },
        { key: "collected", label: "Total", format: money },
      ],
      rows: monthRows((t) => t),
      monthly: true,
    },
    categories: {
      series: [{ name: "Expenses", color: BLUE, values: totals.map((t) => t.expenses) }],
      format: money,
      axis: moneyAxis,
      tableTitle: `Expenses in ${label}`,
      columns: [
        { key: "label", label: "Category" },
        { key: "value", label: "Amount", format: money },
      ],
      rows: expensesByCategory(expenses, month),
      ranked: { format: money, empty: "No expenses this month." },
    },
  };

  const report = reports[type];
  const typeLabel = reportTypes.find((r) => r.id === type).label;

  function exportCsv() {
    const fileName = `IMI ${typeLabel} ${report.monthly ? `${fullLabels[0]} to ${fullLabels[months.length - 1]}` : monthLabel(month)}.csv`;
    downloadCsv(fileName, report.columns, report.rows);
  }

  return (
    <AppLayout active="reports">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <TodayLabel />
          <h1 className="mt-1 mb-0 text-[32px] font-bold">Reports</h1>
        </div>
        <div className="flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={exportCsv}
            className="min-h-13 cursor-pointer rounded-xl bg-role-admin px-6 text-[17px] font-bold text-white hover:opacity-90"
          >
            Export to Excel (CSV)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-13 cursor-pointer rounded-xl border-2 border-role-admin bg-white px-6 text-[17px] font-bold text-role-admin hover:bg-grey-soft"
          >
            Save as PDF
          </button>
        </div>
      </header>

      <div className="print:hidden">
        <MonthNav
          label={label}
          canGoBack={selected > 0}
          canGoForward={!isCurrent}
          onBack={() => setSelected(selected - 1)}
          onForward={() => setSelected(selected + 1)}
        />
      </div>

      <SummaryTiles totals={totals[selected]} label={label} />

      <div role="tablist" aria-label="Report type" className="flex flex-wrap gap-2 print:hidden">
        {reportTypes.map((r) => {
          const active = r.id === type;
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setType(r.id)}
              className={`min-h-12 cursor-pointer rounded-xl border-2 px-4 text-base font-bold ${
                active ? "border-role-admin bg-role-admin text-white" : "border-line bg-white text-role-admin hover:border-role-admin"
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </div>

      <Card title={`${typeLabel} — last ${months.length} months`}>
        <MonthlyBars
          title={`${typeLabel}, ${fullLabels[0]} to ${fullLabels[months.length - 1]}`}
          labels={shortLabels}
          fullLabels={fullLabels}
          series={report.series}
          format={report.format}
          axisFormat={report.axis}
          selected={selected}
          onSelect={setSelected}
        />
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        {report.ranked && (
          <div className="min-w-0 flex-[1_1_320px]">
            <Card title={report.tableTitle}>
              <RankedBars rows={report.rows} format={report.ranked.format} empty={report.ranked.empty} />
            </Card>
          </div>
        )}
        <div className="min-w-0 flex-[1_1_420px]">
          <Card title={report.ranked ? `${report.tableTitle} — table` : report.tableTitle}>
            <ReportTable columns={report.columns} rows={report.rows} highlight={report.monthly ? selected : undefined} />
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
