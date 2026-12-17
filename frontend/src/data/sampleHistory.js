import { CONSULTATION_FEE, exams } from "./exams";
import { addDays, formatDate, parseDate } from "../utils/dates";

const HISTORY_DAYS = 180;
const NAMES = [
  "Awa Ceesay", "Fatou Sanneh", "Isatou Jallow", "Mariama Bah", "Ndey Touray", "Haddy Camara",
  "Kaddy Jobe", "Binta Sowe", "Aji Njie", "Rohey Darboe", "Jainaba Faal", "Sainabou Jatta",
  "Lamin Ceesay", "Ousman Bojang", "Musa Drammeh", "Fanta Manneh", "Oumie Sarr", "Nyima Saidy",
];
const EXAM_WEIGHTS = [
  ["ABD Pelvic Scan", 40], ["Trans Vaginal Scan (TVS)", 10], ["Umbilical Artery Doppler", 12],
  ["Breast Scan", 8], ["Thyroid Scan", 6], ["Soft Tissue Scan", 8], ["Neck Scan", 3],
  ["Scrotal / Testicular Scan", 3], ["Doppler Ultrasound (Upper & Lower Limbs)", 4], ["Echocardiogram", 6],
];
const TIMES_WEEKDAY = ["2:40pm", "3:10pm", "3:45pm", "4:20pm", "4:55pm", "5:30pm", "6:05pm", "6:40pm"];
const TIMES_SATURDAY = ["9:20am", "10:05am", "10:50am", "11:35am", "12:20pm", "1:15pm", "2:10pm", "3:20pm"];

function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weighted(random, items) {
  const total = items.reduce((sum, [, w]) => sum + w, 0);
  let pick = random() * total;
  for (const [value, w] of items) {
    pick -= w;
    if (pick <= 0) return value;
  }
  return items[0][0];
}

const priceOf = (name) => exams.find((e) => e.name === name).price;

export function historyPayments(today) {
  const random = seededRandom(20261);
  const payments = [];
  const end = parseDate(today);
  for (let back = HISTORY_DAYS; back >= 1; back--) {
    const day = addDays(end, -back);
    const weekday = day.getUTCDay();
    if (weekday === 0) continue;
    const times = weekday === 6 ? TIMES_SATURDAY : TIMES_WEEKDAY;
    const count = 3 + Math.floor(random() * 6);
    for (let i = 0; i < count; i++) {
      const exam = weighted(random, EXAM_WEIGHTS);
      const referred = random() < 0.6;
      const consultation = referred ? 0 : CONSULTATION_FEE;
      payments.push({
        id: `h-${back}-${i}`,
        date: formatDate(day),
        time: times[i],
        patient: NAMES[Math.floor(random() * NAMES.length)],
        exams: exam,
        method: weighted(random, [["Cash", 50], ["Wave", 32], ["Bank", 18]]),
        reference: "",
        amount: priceOf(exam) + consultation,
        consultation,
        takenBy: "Amie",
        newPatient: random() < 0.35,
      });
    }
  }
  return payments;
}

export function historyExpenses(today, fromDaysAgo) {
  const random = seededRandom(7177);
  const expenses = [];
  const end = parseDate(today);
  const sourceOf = (category) => (category === "Electricity" || category === "Phone and internet credit" ? "Wave" : category === "Medical supplies" ? "Bank" : "Cash");
  const add = (back, description, category, amount) =>
    expenses.push({
      id: `he-${back}-${expenses.length}`,
      date: formatDate(addDays(end, -back)),
      description,
      category,
      amount,
      paidFrom: sourceOf(category),
      paidBy: "Amie",
    });
  for (let back = HISTORY_DAYS; back > fromDaysAgo; back--) {
    if (addDays(end, -back).getUTCDay() === 0) continue;
    if (back % 14 === 0) add(back, "NAWEC electricity cash power", "Electricity", 1500);
    if (back % 6 === 0) add(back, "Fuel for the generator", "Fuel", 500 + Math.round(random() * 4) * 50);
    if (back % 20 === 0) add(back, "Ultrasound gel and probe covers", "Medical supplies", 600 + Math.round(random() * 6) * 100);
    if (back % 9 === 0) add(back, "Cleaning supplies", "Cleaning", 250 + Math.round(random() * 2) * 50);
    if (back % 30 === 0) add(back, "Africell credit for the clinic phone", "Phone and internet credit", 200);
    if (back % 45 === 0) add(back, "Printer paper and ink", "Office supplies", 850);
    if (back % 60 === 0) add(back, "Repairs around the clinic", "Repairs", 400 + Math.round(random() * 4) * 100);
  }
  return expenses;
}
