const DAY = 24 * 60 * 60 * 1000;

export function parseDate(ddmmyyyy) {
  const [day, month, year] = ddmmyyyy.split("/").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function formatDate(date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getUTCFullYear()}`;
}

export function addDays(date, days) {
  return new Date(date.getTime() + days * DAY);
}

export function daysBetween(from, to) {
  return Math.round((to.getTime() - from.getTime()) / DAY);
}
