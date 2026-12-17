import { addDays, currentDate, formatDate, fullDayName, parseDate } from "../utils/dates";

export const todayDate = currentDate();

export const today = `${fullDayName(todayDate)} ${todayDate}`;

function daysAgo(days) {
  return formatDate(addDays(parseDate(todayDate), -days));
}

function weekdayAhead(count) {
  let date = parseDate(todayDate);
  let found = 0;
  while (found < count) {
    date = addDays(date, 1);
    const day = date.getUTCDay();
    if (day !== 0 && day !== 6) found++;
  }
  return formatDate(date);
}

export const staffAccounts = [
  { id: 1, username: "amie", name: "Amie", role: "reception", phone: "+220 7001234", password: "" },
  { id: 2, username: "dr", name: "Dr.", role: "doctor", phone: "+220 9901234", password: "" },
  { id: 3, username: "barrydevhub", name: "BarryDevHub", role: "admin", phone: "", password: "" },
];

export const todayPatients = [
  { id: 1, name: "Ndey Faal", time: "2:30pm", exam: "ABD Pelvic Scan", exams: ["ABD Pelvic Scan"], stage: "coming" },
  { id: 2, name: "Sainabou Drammeh", time: "3:00pm", exam: "Trans Vaginal Scan (TVS)", exams: ["Trans Vaginal Scan (TVS)"], stage: "coming" },
  { id: 3, name: "Haddy Njie", exam: "Soft Tissue Scan", exams: ["Soft Tissue Scan"], wait: "11 min", stage: "waiting" },
  { id: 4, name: "Binta Jammeh", exam: "Umbilical Artery Doppler", exams: ["Umbilical Artery Doppler"], wait: "6 min", stage: "waiting" },
  { id: 5, name: "Mariama Jallow", exam: "ABD Pelvic Scan + UA Doppler", exams: ["ABD Pelvic Scan", "Umbilical Artery Doppler"], due: "D3,500", stage: "pay" },
  { id: 6, name: "Kaddy Bah", exam: "Balance from this morning", exams: [], due: "D1,300", stage: "pay" },
];

export const allPatients = [
  {
    id: 1, clinicNo: "IMI-0142", name: "Ndey Faal", phone: "+220 3456789", lastVisit: daysAgo(21),
    sex: "Female", age: 31, area: "Bakau", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: { lmp: daysAgo(109), gravida: 1, para: 0 },
    vitals: [{ date: daysAgo(21), systolic: 112, diastolic: 72, weight: 61, pulse: 78 }],
    timeline: [
      { date: daysAgo(21), type: "payment", title: "Paid D1,000", detail: "Cash" },
      { date: daysAgo(21), type: "report", title: "ABD Pelvic Scan report", detail: "Early pregnancy, single live fetus" },
      { date: daysAgo(21), type: "visit", title: "ABD Pelvic Scan", detail: "First visit" },
    ],
  },
  {
    id: 2, clinicNo: "IMI-0187", name: "Sainabou Drammeh", phone: "+220 7012345", lastVisit: daysAgo(5),
    sex: "Female", age: 27, area: "Serekunda", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    vitals: [{ date: daysAgo(5), systolic: 118, diastolic: 76, weight: 58, pulse: 74 }],
    timeline: [
      { date: daysAgo(5), type: "visit", title: "Consultation", detail: `Booked TVS for ${todayDate}` },
    ],
  },
  {
    id: 3, clinicNo: "IMI-0098", name: "Haddy Njie", phone: "+220 9923456", lastVisit: todayDate,
    sex: "Female", age: 45, area: "Brikama", nationality: "Gambia", escort: "Ousman Njie (son)", balance: 0,
    notes: "Diabetic. Allergic to latex.",
    pregnancy: null,
    vitals: [
      { date: daysAgo(84), systolic: 138, diastolic: 88, weight: 79, pulse: 82 },
      { date: todayDate, systolic: 132, diastolic: 85, weight: 77, pulse: 80 },
    ],
    timeline: [
      { date: todayDate, type: "visit", title: "Soft Tissue Scan", detail: "Waiting for doctor" },
      { date: daysAgo(84), type: "payment", title: "Paid D1,500", detail: "Wave" },
      { date: daysAgo(84), type: "report", title: "Soft Tissue Scan report", detail: "Small lump in left arm, not worrying" },
      { date: daysAgo(84), type: "visit", title: "Soft Tissue Scan", detail: "" },
    ],
  },
  {
    id: 4, clinicNo: "IMI-0203", name: "Binta Jammeh", phone: "+220 2234567", lastVisit: todayDate,
    sex: "Female", age: 24, area: "Lamin", nationality: "Senegal", escort: "Awa Jammeh (sister)", balance: 0, notes: "",
    pregnancy: { lmp: daysAgo(219), gravida: 2, para: 1 },
    vitals: [
      { date: daysAgo(65), systolic: 108, diastolic: 70, weight: 63, pulse: 84 },
      { date: todayDate, systolic: 114, diastolic: 74, weight: 68, pulse: 88 },
    ],
    timeline: [
      { date: todayDate, type: "visit", title: "Umbilical Artery Doppler", detail: "Waiting for doctor" },
      { date: daysAgo(65), type: "payment", title: "Paid D1,000", detail: "Cash" },
      { date: daysAgo(65), type: "report", title: "ABD Pelvic Scan report", detail: "Single live fetus, 22 weeks" },
      { date: daysAgo(65), type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
  {
    id: 5, clinicNo: "IMI-0056", name: "Mariama Jallow", phone: "+220 7781234", lastVisit: todayDate,
    sex: "Female", age: 29, area: "Brikama", nationality: "Gambia", escort: "Lamin Jallow (husband)", balance: 3500,
    notes: "Allergic to penicillin.",
    pregnancy: { lmp: daysAgo(180), gravida: 3, para: 2 },
    vitals: [
      { date: daysAgo(112), systolic: 110, diastolic: 70, weight: 64, pulse: 76 },
      { date: daysAgo(56), systolic: 116, diastolic: 74, weight: 67, pulse: 80 },
      { date: todayDate, systolic: 124, diastolic: 80, weight: 71, pulse: 84 },
    ],
    timeline: [
      { date: todayDate, type: "report", title: "ABD Pelvic Scan + UA Doppler report", detail: "Normal blood flow, baby growing well" },
      { date: todayDate, type: "visit", title: "ABD Pelvic Scan + Umbilical Artery Doppler", detail: "Ready to pay D3,500" },
      { date: daysAgo(56), type: "payment", title: "Paid D1,000", detail: "Cash" },
      { date: daysAgo(56), type: "report", title: "ABD Pelvic Scan report", detail: "Single live fetus, 17 weeks" },
      { date: daysAgo(56), type: "visit", title: "ABD Pelvic Scan", detail: "" },
      { date: daysAgo(112), type: "payment", title: "Paid D3,500", detail: "Wave" },
      { date: daysAgo(112), type: "report", title: "TVS report", detail: "Early pregnancy confirmed" },
      { date: daysAgo(112), type: "visit", title: "TVS", detail: "First visit" },
    ],
  },
  {
    id: 6, clinicNo: "IMI-0121", name: "Kaddy Bah", phone: "+220 6612345", lastVisit: todayDate,
    sex: "Female", age: 33, area: "Banjul", nationality: "Gambia", escort: "", balance: 1300, notes: "",
    pregnancy: { lmp: daysAgo(236), gravida: 4, para: 3 },
    vitals: [{ date: todayDate, systolic: 120, diastolic: 78, weight: 70, pulse: 86 }],
    timeline: [
      { date: todayDate, type: "payment", title: "Paid D1,200", detail: "Wave · D1,300 still owed" },
      { date: todayDate, type: "report", title: "Umbilical Artery Doppler report", detail: "Normal blood flow" },
      { date: todayDate, type: "visit", title: "Umbilical Artery Doppler", detail: "Morning visit" },
    ],
  },
  {
    id: 7, clinicNo: "IMI-0215", name: "Fatou Ceesay", phone: "+220 3398765", lastVisit: daysAgo(13),
    sex: "Female", age: 38, area: "Kanifing", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    vitals: [],
    timeline: [
      { date: daysAgo(13), type: "payment", title: "Paid D1,000", detail: "Bank" },
      { date: daysAgo(13), type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
  {
    id: 8, clinicNo: "IMI-0077", name: "Isatou Touray", phone: "+220 7654321", lastVisit: daysAgo(49),
    sex: "Female", age: 52, area: "Bakau", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    vitals: [],
    timeline: [
      { date: daysAgo(49), type: "payment", title: "Paid D1,500", detail: "Cash" },
      { date: daysAgo(49), type: "visit", title: "Soft Tissue Scan", detail: "" },
    ],
  },
  {
    id: 9, clinicNo: "IMI-0164", name: "Awa Sowe", phone: "+220 5087654", lastVisit: daysAgo(9),
    sex: "Female", age: 22, area: "Serekunda", nationality: "Guinea", escort: "", balance: 500, notes: "",
    pregnancy: { lmp: daysAgo(97), gravida: 1, para: 0 },
    vitals: [{ date: daysAgo(9), systolic: 106, diastolic: 68, weight: 55, pulse: 80 }],
    timeline: [
      { date: daysAgo(9), type: "payment", title: "Paid D300", detail: "Cash · D500 still owed" },
      { date: daysAgo(9), type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
  {
    id: 10, clinicNo: "IMI-0231", name: "Fatou Jallow", phone: "+220 2109876", lastVisit: daysAgo(2),
    sex: "Female", age: 30, area: "Brusubi", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    vitals: [],
    timeline: [
      { date: daysAgo(2), type: "payment", title: "Paid D1,000", detail: "Wave" },
      { date: daysAgo(2), type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
];

export const lastFinishedPatient = "Mariama Jallow";

export const appointments = [
  { id: 1, date: todayDate, time: "2:30pm", patientId: 1, exam: "ABD Pelvic Scan" },
  { id: 2, date: todayDate, time: "3:00pm", patientId: 2, exam: "Trans Vaginal Scan (TVS)" },
  { id: 3, date: weekdayAhead(1), time: "3:30pm", patientId: 7, exam: "ABD Pelvic Scan" },
  { id: 4, date: weekdayAhead(1), time: "5:00pm", patientId: 9, exam: "ABD Pelvic Scan" },
  { id: 5, date: weekdayAhead(2), time: "2:30pm", patientId: 4, exam: "Umbilical Artery Doppler" },
  { id: 6, date: weekdayAhead(3), time: "4:00pm", patientId: 8, exam: "Soft Tissue Scan" },
  { id: 7, date: weekdayAhead(4), time: "3:00pm", patientId: 10, exam: "Breast Scan" },
  { id: 8, date: weekdayAhead(4), time: "6:30pm", patientId: 3, exam: "Thyroid Scan" },
];

export const recentExpenses = [
  { id: 1, date: todayDate, description: "Fuel for the generator", category: "Fuel", amount: 500, paidFrom: "Cash", paidBy: "Amie" },
  { id: 2, date: todayDate, description: "Cleaning supplies", category: "Cleaning", amount: 250, paidFrom: "Cash", paidBy: "Amie" },
  { id: 3, date: daysAgo(2), description: "Ultrasound gel (2 bottles)", category: "Medical supplies", amount: 600, paidFrom: "Bank", paidBy: "Amie" },
  { id: 4, date: daysAgo(2), description: "Africell credit for the clinic phone", category: "Phone and internet credit", amount: 200, paidFrom: "Wave", paidBy: "Amie" },
  { id: 5, date: daysAgo(3), description: "Water for the waiting room", category: "Water", amount: 150, paidFrom: "Cash", paidBy: "Amie" },
  { id: 6, date: daysAgo(8), description: "NAWEC electricity cash power", category: "Electricity", amount: 1500, paidFrom: "Wave", paidBy: "Amie" },
  { id: 7, date: daysAgo(9), description: "Fuel for the generator", category: "Fuel", amount: 700, paidFrom: "Cash", paidBy: "Amie" },
  { id: 8, date: daysAgo(10), description: "Printer paper and ink", category: "Office supplies", amount: 850, paidFrom: "Cash", paidBy: "Amie" },
  { id: 9, date: daysAgo(15), description: "Fix the waiting room fan", category: "Repairs", amount: 600, paidFrom: "Cash", paidBy: "Amie" },
  { id: 10, date: daysAgo(18), description: "Gloves and probe covers", category: "Medical supplies", amount: 1200, paidFrom: "Bank", paidBy: "Amie" },
  { id: 11, date: daysAgo(26), description: "NAWEC electricity cash power", category: "Electricity", amount: 1500, paidFrom: "Wave", paidBy: "Amie" },
  { id: 12, date: daysAgo(30), description: "Fuel for the generator", category: "Fuel", amount: 650, paidFrom: "Cash", paidBy: "Amie" },
  { id: 13, date: daysAgo(34), description: "Taxi to collect supplies", category: "Transport", amount: 300, paidFrom: "Cash", paidBy: "Amie" },
  { id: 14, date: daysAgo(40), description: "Ultrasound gel (3 bottles)", category: "Medical supplies", amount: 900, paidFrom: "Bank", paidBy: "Amie" },
  { id: 15, date: daysAgo(45), description: "Cleaning supplies", category: "Cleaning", amount: 300, paidFrom: "Cash", paidBy: "Amie" },
];

export const todayPayments = [
  { id: 1, time: "8:40am", patient: "Kaddy Bah", exams: "Umbilical Artery Doppler", method: "Wave", reference: "WV-30117", amount: 1200, consultation: 0, takenBy: "Amie" },
  { id: 2, time: "9:15am", patient: "Ndey Sarr", exams: "ABD Pelvic Scan", method: "Cash", reference: "", amount: 1300, consultation: 300, takenBy: "Amie" },
  { id: 3, time: "10:05am", patient: "Aji Touray", exams: "ABD Pelvic Scan", method: "Cash", reference: "", amount: 1000, consultation: 0, takenBy: "Amie" },
  { id: 4, time: "11:20am", patient: "Fanta Darboe", exams: "ABD Pelvic Scan", method: "Wave", reference: "WV-30482", amount: 1300, consultation: 300, takenBy: "Amie", newPatient: true },
  { id: 5, time: "12:10pm", patient: "Jainaba Camara", exams: "Thyroid Scan", method: "Bank", reference: "BK-7781", amount: 1500, consultation: 0, takenBy: "Amie" },
  { id: 6, time: "12:45pm", patient: "Rohey Ceesay", exams: "ABD Pelvic Scan", method: "Cash", reference: "", amount: 1300, consultation: 300, takenBy: "Amie", newPatient: true },
];

export const sampleReports = {
  5: {
    referred: "Referred",
    measurements: {},
    about: { lmp: "", referredBy: "Dr Ceesay, Brikama Health Centre", history: "Lower belly pain for one week" },
    exams: {
      "ABD Pelvic Scan": {
        findings:
          "LIVER: normal in size and echotexture. No focal lesion seen.\nGALLBLADDER: well distended, no stones seen.\nKIDNEYS: both normal in size and shape. No stones or hydronephrosis.\nURINARY BLADDER: normally distended, wall thickness normal.\nUterus: anteverted, normal in size.\nBilateral adnexa are unremarkable.",
        conclusion: "Normal abdominal and pelvic scan\nNo free fluid seen",
        advice: "Clinical correlation. Review if pain continues.",
        pictures: [],
      },
      "Umbilical Artery Doppler": {
        findings: "Umbilical artery waveform shows normal forward flow in diastole.\nResistance index is within normal range for gestational age.",
        conclusion: "Normal umbilical artery Doppler",
        advice: "Routine antenatal follow-up.",
        pictures: [],
      },
    },
  },
};
