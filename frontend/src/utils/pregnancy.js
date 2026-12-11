import { addDays, daysBetween, formatDate, parseDate } from "./dates";

export function pregnancyFromLmp(lmp, today) {
  const lmpDate = parseDate(lmp);
  const days = daysBetween(lmpDate, parseDate(today));
  return {
    weeks: Math.floor(days / 7),
    days: days % 7,
    dueDate: formatDate(addDays(lmpDate, 280)),
  };
}
