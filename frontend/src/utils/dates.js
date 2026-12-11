const DAY = 24 * 60 * 60 * 1000;

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const FULL_DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function parseDate(ddmmyyyy) {
  const [day, month, year] = ddmmyyyy.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function formatDate(date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getUTCFullYear()}`;
}

export function isValidDate(text) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(text)) return false;
  return formatDate(parseDate(text)) === text;
}

export function dayName(ddmmyyyy) {
  return DAY_NAMES[parseDate(ddmmyyyy).getUTCDay()];
}

export function fullDayName(ddmmyyyy) {
  return FULL_DAY_NAMES[parseDate(ddmmyyyy).getUTCDay()];
}

export function currentDate() {
  const now = new Date();
  return formatDate(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())));
}

export function addDays(date, days) {
  return new Date(date.getTime() + days * DAY);
}

export function addMonths(date, months) {
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const lastDayOfMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDayOfMonth)));
}

export function daysBetween(from, to) {
  return Math.round((to.getTime() - from.getTime()) / DAY);
}

export function currentTime() {
  const now = new Date();
  const hours = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, "0");
  return `${hours % 12 || 12}:${mins}${hours >= 12 ? "pm" : "am"}`;
}
