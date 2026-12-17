import { parseDate } from "../../../utils/dates";
import { totalsByPaidFrom } from "../../reception/expenses/expenseRules";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
export const MONTHS_SHOWN = 6;

export const monthNumber = (date) => {
  const d = parseDate(date);
  return d.getUTCFullYear() * 12 + d.getUTCMonth();
};
export const monthLabel = (n) => `${MONTHS[n % 12]} ${Math.floor(n / 12)}`;
export const shortMonth = (n) => MONTHS[n % 12].slice(0, 3);

export function lastMonths(today) {
  const current = monthNumber(today);
  return Array.from({ length: MONTHS_SHOWN }, (_, i) => current - (MONTHS_SHOWN - 1) + i);
}

const isVisit = (p) => p.exams && p.exams !== "Balance";

export function monthTotals(payments, expenses, month) {
  const paid = payments.filter((p) => monthNumber(p.date) === month);
  const spent = expenses.filter((e) => monthNumber(e.date) === month);
  const sum = (list, f) => list.reduce((total, x) => total + f(x), 0);
  const collected = sum(paid, (p) => p.amount);
  const doctorFees = sum(paid, (p) => p.consultation);
  const income = collected - doctorFees;
  const expenseTotal = sum(spent, (e) => e.amount);
  const visits = paid.filter(isVisit);
  const byMethod = (method) => sum(paid.filter((p) => p.method === method), (p) => p.amount);
  const spentFrom = totalsByPaidFrom(spent);
  return {
    month,
    collected,
    doctorFees,
    income,
    expenses: expenseTotal,
    leftOver: income - expenseTotal,
    cash: byMethod("Cash"),
    wave: byMethod("Wave"),
    bank: byMethod("Bank"),
    expensesCash: spentFrom.Cash,
    expensesWave: spentFrom.Wave,
    expensesBank: spentFrom.Bank,
    newPatients: visits.filter((p) => p.newPatient).length,
    returning: visits.filter((p) => !p.newPatient).length,
    exams: visits.reduce((n, p) => n + p.exams.split(" + ").length, 0),
  };
}

export function examsByType(payments, month) {
  const counts = {};
  payments
    .filter((p) => monthNumber(p.date) === month && isVisit(p))
    .forEach((p) => p.exams.split(" + ").forEach((name) => (counts[name] = (counts[name] || 0) + 1)));
  return Object.entries(counts)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

export function expensesByCategory(expenses, month) {
  const sums = {};
  expenses
    .filter((e) => monthNumber(e.date) === month)
    .forEach((e) => (sums[e.category] = (sums[e.category] || 0) + e.amount));
  return Object.entries(sums)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

function csvCell(value) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function downloadCsv(fileName, columns, rows) {
  const lines = [columns.map((c) => csvCell(c.label)), ...rows.map((r) => columns.map((c) => csvCell(r[c.key])))];
  const blob = new Blob([`\ufeff${lines.map((l) => l.join(",")).join("\r\n")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
