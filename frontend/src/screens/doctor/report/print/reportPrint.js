export function dayNumberId(today, dayNumber) {
  const [day, month, year] = today.split("/");
  return `${day}/${month}/${year.slice(2)}/${dayNumber}`;
}

export function titleOf(sex) {
  if (sex === "Female") return "Ms.";
  if (sex === "Male") return "Mr.";
  return "";
}

export function ageGender(patient) {
  const age = patient.age !== "" && patient.age != null ? `${patient.age}Y` : "";
  const sex = patient.sex ? patient.sex.toLowerCase() : "";
  return [age, sex].filter(Boolean).join(" / ");
}

export function time24(time) {
  const match = /(\d+):(\d+)(am|pm)/.exec(time || "");
  if (!match) return "";
  const hours = (Number(match[1]) % 12) + (match[3] === "pm" ? 12 : 0);
  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

export function reportDate(today, time) {
  const date = today.replace(/\//g, "-");
  const clock = time24(time);
  return clock ? `${date} / ${clock}` : date;
}

export const linesOf = (text) =>
  (text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
