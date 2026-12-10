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

export const waitingCount = todayPatients.filter((p) => p.stage === "waiting").length;

export const allPatients = [
  { id: 1, clinicNo: "IMI-0142", name: "Ndey Faal", phone: "+220 3456789", lastVisit: "16/11/2026" },
  { id: 2, clinicNo: "IMI-0187", name: "Sainabou Drammeh", phone: "+220 7012345", lastVisit: "02/12/2026" },
  { id: 3, clinicNo: "IMI-0098", name: "Haddy Njie", phone: "+220 9923456", lastVisit: "07/12/2026" },
  { id: 4, clinicNo: "IMI-0203", name: "Binta Jammeh", phone: "+220 2234567", lastVisit: "07/12/2026" },
  { id: 5, clinicNo: "IMI-0056", name: "Mariama Jallow", phone: "+220 7781234", lastVisit: "07/12/2026" },
  { id: 6, clinicNo: "IMI-0121", name: "Kaddy Bah", phone: "+220 6612345", lastVisit: "07/12/2026" },
  { id: 7, clinicNo: "IMI-0215", name: "Fatou Ceesay", phone: "+220 3398765", lastVisit: "24/11/2026" },
  { id: 8, clinicNo: "IMI-0077", name: "Isatou Touray", phone: "+220 7654321", lastVisit: "19/10/2026" },
  { id: 9, clinicNo: "IMI-0164", name: "Awa Sowe", phone: "+220 5087654", lastVisit: "28/11/2026" },
  { id: 10, clinicNo: "IMI-0231", name: "Fatou Jallow", phone: "+220 2109876", lastVisit: "05/12/2026" },
];

export const lastFinishedPatient = "Mariama Jallow";

export const todayTotals = { paidPatients: 5, collected: "D7,600" };
