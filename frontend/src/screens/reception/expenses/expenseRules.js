import { addDays, parseDate } from "../../../utils/dates";

export const RECEPTION_DAYS = 7;

export function groupByDate(expenses) {
  const dates = [...new Set(expenses.map((e) => e.date))].sort((a, b) => parseDate(b) - parseDate(a));
  return dates.map((date) => ({ date, items: expenses.filter((e) => e.date === date) }));
}

export function earliestReceptionDate(today) {
  return addDays(parseDate(today), -(RECEPTION_DAYS - 1));
}
