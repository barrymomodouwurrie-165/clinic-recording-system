import { addDays, parseDate } from "../../../utils/dates";
import { formatDalasi } from "../../../utils/money";

export const RECEPTION_DAYS = 7;

export const PAID_FROM = ["Cash", "Wave", "Bank"];

export const paidFromOf = (expense) => expense.paidFrom || "Cash";

export function totalsByPaidFrom(expenses) {
  const sums = Object.fromEntries(PAID_FROM.map((source) => [source, 0]));
  expenses.forEach((e) => (sums[paidFromOf(e)] += e.amount));
  return sums;
}

export function paidFromText(expenses) {
  const sums = totalsByPaidFrom(expenses);
  return PAID_FROM.filter((source) => sums[source] > 0)
    .map((source) => `${source} ${formatDalasi(sums[source])}`)
    .join(" · ");
}

export function groupByDate(expenses) {
  const dates = [...new Set(expenses.map((e) => e.date))].sort((a, b) => parseDate(b) - parseDate(a));
  return dates.map((date) => ({ date, items: expenses.filter((e) => e.date === date) }));
}

export function earliestReceptionDate(today) {
  return addDays(parseDate(today), -(RECEPTION_DAYS - 1));
}
