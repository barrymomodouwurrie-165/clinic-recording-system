export const today = "Monday 07/12/2026";

export const receptionUser = "Amie";

export const staffAccounts = [
  { username: "amie", name: "Amie", role: "reception", home: "/reception" },
  { username: "dr", name: "Dr.", role: "doctor", home: "/doctor" },
  { username: "barrydevhub", name: "BarryDevHub", role: "admin", home: "/reception" },
];

export const todayPatients = [
  { id: 1, name: "Ndey Faal", time: "2:30pm", exam: "ABD Pelvic Scan", exams: ["ABD Pelvic Scan"], stage: "coming" },
  { id: 2, name: "Sainabou Drammeh", time: "3:00pm", exam: "Trans Vaginal Scan (TVS)", exams: ["Trans Vaginal Scan (TVS)"], stage: "coming" },
  { id: 3, name: "Haddy Njie", exam: "Soft Tissue Scan", exams: ["Soft Tissue Scan"], wait: "11 min", stage: "waiting" },
  { id: 4, name: "Binta Jammeh", exam: "Umbilical Artery Doppler", exams: ["Umbilical Artery Doppler"], wait: "6 min", stage: "waiting" },
  { id: 5, name: "Mariama Jallow", exam: "ABD Pelvic Scan + UA Doppler", exams: ["ABD Pelvic Scan", "Umbilical Artery Doppler"], due: "D3,500", stage: "pay" },
  { id: 6, name: "Kaddy Bah", exam: "Balance from this morning", exams: [], due: "D1,300", stage: "pay" },
];

export const waitingCount = todayPatients.filter((p) => p.stage === "waiting").length;

export const todayDate = "07/12/2026";

export const allPatients = [
  {
    id: 1, clinicNo: "IMI-0142", name: "Ndey Faal", phone: "+220 3456789", lastVisit: "16/11/2026",
    sex: "Female", age: 31, area: "Bakau", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: { lmp: "20/08/2026", gravida: 1, para: 0 },
    timeline: [
      { date: "16/11/2026", type: "payment", title: "Paid D1,000", detail: "Cash" },
      { date: "16/11/2026", type: "report", title: "ABD Pelvic Scan report", detail: "Early pregnancy, single live fetus" },
      { date: "16/11/2026", type: "visit", title: "ABD Pelvic Scan", detail: "First visit" },
    ],
  },
  {
    id: 2, clinicNo: "IMI-0187", name: "Sainabou Drammeh", phone: "+220 7012345", lastVisit: "02/12/2026",
    sex: "Female", age: 27, area: "Serekunda", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    timeline: [
      { date: "02/12/2026", type: "visit", title: "Consultation", detail: "Booked TVS for 07/12/2026" },
    ],
  },
  {
    id: 3, clinicNo: "IMI-0098", name: "Haddy Njie", phone: "+220 9923456", lastVisit: "07/12/2026",
    sex: "Female", age: 45, area: "Brikama", nationality: "Gambia", escort: "Ousman Njie (son)", balance: 0,
    notes: "Diabetic. Allergic to latex.",
    pregnancy: null,
    timeline: [
      { date: "07/12/2026", type: "visit", title: "Soft Tissue Scan", detail: "Waiting for doctor" },
      { date: "14/09/2026", type: "payment", title: "Paid D1,500", detail: "Wave" },
      { date: "14/09/2026", type: "report", title: "Soft Tissue Scan report", detail: "Small lump in left arm, not worrying" },
      { date: "14/09/2026", type: "visit", title: "Soft Tissue Scan", detail: "" },
    ],
  },
  {
    id: 4, clinicNo: "IMI-0203", name: "Binta Jammeh", phone: "+220 2234567", lastVisit: "07/12/2026",
    sex: "Female", age: 24, area: "Lamin", nationality: "Senegal", escort: "Awa Jammeh (sister)", balance: 0, notes: "",
    pregnancy: { lmp: "02/05/2026", gravida: 2, para: 1 },
    timeline: [
      { date: "07/12/2026", type: "visit", title: "Umbilical Artery Doppler", detail: "Waiting for doctor" },
      { date: "03/10/2026", type: "payment", title: "Paid D1,000", detail: "Cash" },
      { date: "03/10/2026", type: "report", title: "ABD Pelvic Scan report", detail: "Single live fetus, 22 weeks" },
      { date: "03/10/2026", type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
  {
    id: 5, clinicNo: "IMI-0056", name: "Mariama Jallow", phone: "+220 7781234", lastVisit: "07/12/2026",
    sex: "Female", age: 29, area: "Brikama", nationality: "Gambia", escort: "Lamin Jallow (husband)", balance: 3500,
    notes: "Allergic to penicillin.",
    pregnancy: { lmp: "10/06/2026", gravida: 3, para: 2 },
    timeline: [
      { date: "07/12/2026", type: "report", title: "ABD Pelvic Scan + UA Doppler report", detail: "Normal blood flow, baby growing well" },
      { date: "07/12/2026", type: "visit", title: "ABD Pelvic Scan + Umbilical Artery Doppler", detail: "Ready to pay D3,500" },
      { date: "12/10/2026", type: "payment", title: "Paid D1,000", detail: "Cash" },
      { date: "12/10/2026", type: "report", title: "ABD Pelvic Scan report", detail: "Single live fetus, 17 weeks" },
      { date: "12/10/2026", type: "visit", title: "ABD Pelvic Scan", detail: "" },
      { date: "17/08/2026", type: "payment", title: "Paid D3,500", detail: "Wave" },
      { date: "17/08/2026", type: "report", title: "TVS report", detail: "Early pregnancy confirmed" },
      { date: "17/08/2026", type: "visit", title: "TVS", detail: "First visit" },
    ],
  },
  {
    id: 6, clinicNo: "IMI-0121", name: "Kaddy Bah", phone: "+220 6612345", lastVisit: "07/12/2026",
    sex: "Female", age: 33, area: "Banjul", nationality: "Gambia", escort: "", balance: 1300, notes: "",
    pregnancy: { lmp: "15/04/2026", gravida: 4, para: 3 },
    timeline: [
      { date: "07/12/2026", type: "payment", title: "Paid D1,200", detail: "Wave · D1,300 still owed" },
      { date: "07/12/2026", type: "report", title: "Umbilical Artery Doppler report", detail: "Normal blood flow" },
      { date: "07/12/2026", type: "visit", title: "Umbilical Artery Doppler", detail: "Morning visit" },
    ],
  },
  {
    id: 7, clinicNo: "IMI-0215", name: "Fatou Ceesay", phone: "+220 3398765", lastVisit: "24/11/2026",
    sex: "Female", age: 38, area: "Kanifing", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    timeline: [
      { date: "24/11/2026", type: "payment", title: "Paid D1,000", detail: "Bank" },
      { date: "24/11/2026", type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
  {
    id: 8, clinicNo: "IMI-0077", name: "Isatou Touray", phone: "+220 7654321", lastVisit: "19/10/2026",
    sex: "Female", age: 52, area: "Bakau", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    timeline: [
      { date: "19/10/2026", type: "payment", title: "Paid D1,500", detail: "Cash" },
      { date: "19/10/2026", type: "visit", title: "Soft Tissue Scan", detail: "" },
    ],
  },
  {
    id: 9, clinicNo: "IMI-0164", name: "Awa Sowe", phone: "+220 5087654", lastVisit: "28/11/2026",
    sex: "Female", age: 22, area: "Serekunda", nationality: "Guinea", escort: "", balance: 500, notes: "",
    pregnancy: { lmp: "01/09/2026", gravida: 1, para: 0 },
    timeline: [
      { date: "28/11/2026", type: "payment", title: "Paid D300", detail: "Cash · D500 still owed" },
      { date: "28/11/2026", type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
  {
    id: 10, clinicNo: "IMI-0231", name: "Fatou Jallow", phone: "+220 2109876", lastVisit: "05/12/2026",
    sex: "Female", age: 30, area: "Brusubi", nationality: "Gambia", escort: "", balance: 0, notes: "",
    pregnancy: null,
    timeline: [
      { date: "05/12/2026", type: "payment", title: "Paid D1,000", detail: "Wave" },
      { date: "05/12/2026", type: "visit", title: "ABD Pelvic Scan", detail: "" },
    ],
  },
];

export const lastFinishedPatient = "Mariama Jallow";

export const todayTotals = { paidPatients: 5, collected: "D7,600" };

export const appointments = [
  { id: 1, date: "07/12/2026", time: "2:30pm", patientId: 1, exam: "ABD Pelvic Scan" },
  { id: 2, date: "07/12/2026", time: "3:00pm", patientId: 2, exam: "Trans Vaginal Scan (TVS)" },
  { id: 3, date: "08/12/2026", time: "3:30pm", patientId: 7, exam: "ABD Pelvic Scan" },
  { id: 4, date: "08/12/2026", time: "5:00pm", patientId: 9, exam: "ABD Pelvic Scan" },
  { id: 5, date: "09/12/2026", time: "2:30pm", patientId: 4, exam: "Umbilical Artery Doppler" },
  { id: 6, date: "10/12/2026", time: "4:00pm", patientId: 8, exam: "Soft Tissue Scan" },
  { id: 7, date: "11/12/2026", time: "3:00pm", patientId: 10, exam: "Breast Scan" },
  { id: 8, date: "11/12/2026", time: "6:30pm", patientId: 3, exam: "Thyroid Scan" },
];

export const todayExpenses = [
  { id: 1, description: "Fuel for the generator", category: "Fuel", amount: 500, paidBy: "Amie" },
  { id: 2, description: "Cleaning supplies", category: "Cleaning", amount: 250, paidBy: "Amie" },
];

export const todayPayments = [
  { id: 1, time: "8:40am", patient: "Kaddy Bah", exams: "Umbilical Artery Doppler", method: "Wave", reference: "WV-30117", amount: 1200, consultation: 0, takenBy: "Amie" },
  { id: 2, time: "9:15am", patient: "Ndey Sarr", exams: "ABD Pelvic Scan", method: "Cash", reference: "", amount: 1300, consultation: 300, takenBy: "Amie" },
  { id: 3, time: "10:05am", patient: "Aji Touray", exams: "ABD Pelvic Scan", method: "Cash", reference: "", amount: 1000, consultation: 0, takenBy: "Amie" },
  { id: 4, time: "11:20am", patient: "Fanta Darboe", exams: "ABD Pelvic Scan", method: "Wave", reference: "WV-30482", amount: 1300, consultation: 300, takenBy: "BarryDevHub" },
  { id: 5, time: "12:10pm", patient: "Jainaba Camara", exams: "Thyroid Scan", method: "Bank", reference: "BK-7781", amount: 1500, consultation: 0, takenBy: "Amie" },
  { id: 6, time: "12:45pm", patient: "Rohey Ceesay", exams: "ABD Pelvic Scan", method: "Cash", reference: "", amount: 1300, consultation: 300, takenBy: "Amie" },
];
