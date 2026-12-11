import { addDays, addMonths, daysBetween, formatDate, parseDate } from "../../../utils/dates";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SLOT_MINUTES = 30;

function timeLabel(minutes) {
  const hours = Math.floor(minutes / 60);
  const mins = String(minutes % 60).padStart(2, "0");
  return `${hours % 12 || 12}:${mins}${hours >= 12 ? "pm" : "am"}`;
}

function makeSlots(startMinutes, endMinutes) {
  const slots = [];
  for (let m = startMinutes; m <= endMinutes; m += SLOT_MINUTES) slots.push(timeLabel(m));
  return slots;
}

const weekdaySlots = makeSlots(14 * 60 + 30, 19 * 60);
const saturdaySlots = makeSlots(9 * 60, 16 * 60);

export function slotsFor(date) {
  const day = parseDate(date).getUTCDay();
  if (day === 0) return [];
  return day === 6 ? saturdaySlots : weekdaySlots;
}

export function dayName(date) {
  return DAY_NAMES[parseDate(date).getUTCDay()];
}

export function bookingWindow(today) {
  const first = parseDate(today);
  const last = addMonths(first, 2);
  const firstMonday = addDays(first, -((first.getUTCDay() + 6) % 7));
  return {
    first,
    last,
    firstMonday,
    lastWeekIndex: Math.floor(daysBetween(firstMonday, last) / 7),
  };
}

export function weekDays(range, weekIndex) {
  const monday = addDays(range.firstMonday, weekIndex * 7);
  return Array.from({ length: 6 }, (_, i) => {
    const date = addDays(monday, i);
    return {
      date: formatDate(date),
      name: DAY_NAMES[date.getUTCDay()],
      open: date >= range.first && date <= range.last,
    };
  });
}
