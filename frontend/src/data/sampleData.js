export const today = "Monday 07/12/2026";

export const receptionUser = "Amie";

export const staffAccounts = [
  { username: "amie", name: "Amie", role: "reception", home: "/reception" },
  { username: "dr", name: "Dr.", role: "doctor", home: "/doctor" },
  { username: "barrydevhub", name: "BarryDevHub", role: "admin", home: "/reception" },
];

export const todayPatients = [
  { id: 1, name: "Ndey Faal", time: "2:30pm", exam: "ABD Pelvic Scan", stage: "coming" },
  { id: 2, name: "Sainabou Drammeh", time: "3:00pm", exam: "TVS", stage: "coming" },
  { id: 3, name: "Haddy Njie", exam: "Soft Tissue Scan", wait: "11 min", stage: "waiting" },
  { id: 4, name: "Binta Jammeh", exam: "Umbilical Artery Doppler", wait: "6 min", stage: "waiting" },
  { id: 5, name: "Mariama Jallow", exam: "ABD Pelvic Scan + UA Doppler", due: "D3,300", stage: "pay" },
  { id: 6, name: "Kaddy Bah", exam: "Balance from this morning", due: "D1,300", stage: "pay" },
];

export const lastFinishedPatient = "Mariama Jallow";

export const todayTotals = { paidPatients: 5, collected: "D7,600" };
