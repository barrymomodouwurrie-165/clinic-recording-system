import { DAY_NAMES, formatDate, parseDate } from "../../../utils/dates";

export const FIELDS = [
  { key: "date", label: "Date", required: true, words: ["date", "day"] },
  { key: "name", label: "Patient name", required: true, words: ["name", "patient", "client"] },
  { key: "phone", label: "Phone", words: ["phone", "tel", "mobile", "contact", "number"] },
  { key: "sex", label: "Sex", words: ["sex", "gender"] },
  { key: "age", label: "Age", words: ["age"] },
  { key: "area", label: "Area", words: ["area", "address", "town", "location"] },
  { key: "exam", label: "Exam", words: ["exam", "scan", "service", "test", "procedure"] },
  { key: "amount", label: "Amount paid", words: ["amount", "paid", "fee", "price", "cost", "total"] },
  { key: "method", label: "Payment method", words: ["method", "mode", "payment", "paid by", "paid with"] },
  { key: "referredBy", label: "Referred by", words: ["referred", "referral", "doctor", "ref"] },
];

export function guessColumns(headers) {
  const used = new Set();
  const match = {};
  FIELDS.forEach((f) => {
    const i = headers.findIndex((h, n) => !used.has(n) && f.words.some((w) => h.toLowerCase().includes(w)));
    match[f.key] = i >= 0 ? i : null;
    if (i >= 0) used.add(i);
  });
  return match;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const YEARS_BACK = 6;

function build(day, month, year) {
  const d = new Date(Date.UTC(year, month, day));
  return d.getUTCDate() === day && d.getUTCMonth() === month ? d : null;
}

export function readOldDate(text, fallbackYear, today) {
  const raw = String(text).trim();
  if (!raw) return { error: "No date" };
  const end = parseDate(today);
  const done = (d, guessed = false) =>
    !d ? { error: `Unclear date "${raw}"` } : d > end ? { error: `Date in the future "${raw}"` } : { date: formatDate(d), guessed };

  if (/^\d{5}(\.\d+)?$/.test(raw)) return done(new Date(Date.UTC(1899, 11, 30) + Math.floor(Number(raw)) * 86400000));

  const numeric = raw.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/);
  if (numeric) {
    const year = numeric[3].length === 2 ? 2000 + Number(numeric[3]) : Number(numeric[3]);
    return done(build(Number(numeric[1]), Number(numeric[2]) - 1, year));
  }

  const lower = raw.toLowerCase().replace(/,/g, " ");
  const weekday = DAY_NAMES.findIndex((w) => lower.split(/\s+/).some((word) => word.startsWith(w.toLowerCase())));
  const words = lower.replace(/\b(sun|mon|tue|wed|thu|fri|sat)[a-z]*\b/g, " ").trim().split(/\s+/);
  let day = null;
  let month = null;
  let year = null;
  words.forEach((w) => {
    const m = MONTHS.findIndex((name) => w.startsWith(name));
    if (m >= 0 && /^[a-z]+\.?$/.test(w)) month = m;
    else if (/^\d{4}$/.test(w)) year = Number(w);
    else if (/^\d{1,2}(st|nd|rd|th)?$/.test(w)) day = parseInt(w, 10);
  });
  if (day === null || month === null) return { error: `Unclear date "${raw}"` };

  if (year) {
    const d = build(day, month, year);
    if (d && weekday >= 0 && d.getUTCDay() !== weekday) return { error: `"${raw}" is not that weekday` };
    return done(d);
  }

  const thisYear = end.getUTCFullYear();
  const candidates = [];
  for (let y = thisYear; y > thisYear - YEARS_BACK; y--) {
    const d = build(day, month, y);
    if (d && d <= end && (weekday < 0 || d.getUTCDay() === weekday)) candidates.push(d);
  }
  if (weekday >= 0) {
    if (candidates.length === 1) return done(candidates[0], true);
    const fallback = candidates.find((d) => d.getUTCFullYear() === fallbackYear);
    if (fallback) return done(fallback, true);
    return { error: `Unclear year for "${raw}"` };
  }
  return done(build(day, month, fallbackYear), true);
}

export function readPhone(text) {
  let digits = String(text).replace(/\D/g, "");
  if (!digits) return { phone: "" };
  if (digits.length === 10 && digits.startsWith("220")) digits = digits.slice(3);
  if (digits.length !== 7) return { error: `Phone "${text}" is not 7 digits` };
  return { phone: `+220 ${digits}` };
}

function readSex(text) {
  const t = String(text).trim().toLowerCase();
  return t.startsWith("f") ? "Female" : t.startsWith("m") ? "Male" : "";
}

function readMethod(text) {
  const t = String(text).trim().toLowerCase();
  return t.includes("wave") ? "Wave" : t.includes("bank") || t.includes("transfer") ? "Bank" : "Cash";
}

export function checkRow(cells, columns, fallbackYear, today, examList) {
  const cell = (key) => (columns[key] === null || columns[key] === undefined ? "" : String(cells[columns[key]] ?? "").trim());
  const problems = [];
  const name = cell("name").replace(/\s+/g, " ");
  if (!name) problems.push("Missing name");
  const phone = readPhone(cell("phone"));
  if (phone.error) problems.push(phone.error);
  const date = readOldDate(cell("date"), fallbackYear, today);
  if (date.error) problems.push(date.error);
  const examText = cell("exam");
  const known = examList.find((e) => e.name.toLowerCase() === examText.toLowerCase());
  const age = parseInt(cell("age"), 10);
  return {
    problems,
    record: {
      date: date.date || "",
      guessedYear: !!date.guessed,
      name,
      phone: phone.phone || "",
      sex: readSex(cell("sex")),
      age: Number.isFinite(age) ? age : "",
      area: cell("area"),
      exam: known ? known.name : examText,
      amount: Number(cell("amount").replace(/[^\d.]/g, "")) || 0,
      method: readMethod(cell("method")),
      referredBy: cell("referredBy"),
    },
  };
}

export const patientKey = (r) => (r.phone ? `p:${r.phone}` : `n:${r.name.toLowerCase()}`);

export function findExisting(patients, r) {
  if (r.phone) {
    const byPhone = patients.find((p) => p.phone === r.phone);
    if (byPhone) return byPhone;
  }
  return patients.find((p) => p.name.toLowerCase() === r.name.toLowerCase() && (!p.phone || !r.phone)) || null;
}

export function countPatients(records, patients) {
  const seen = new Set();
  let added = 0;
  let merged = 0;
  records.forEach((r) => {
    const existing = findExisting(patients, r);
    const key = existing ? `id:${existing.id}` : patientKey(r);
    if (seen.has(key) || existing) merged++;
    else added++;
    seen.add(key);
  });
  return { added, merged };
}
