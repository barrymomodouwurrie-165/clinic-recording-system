export const CONSULTATION_FEE = 300;

export const exams = [
  { name: "ABD Pelvic Scan", price: 1000 },
  { name: "Trans Vaginal Scan (TVS)", price: 3500 },
  { name: "Breast Scan", price: 1500 },
  { name: "Thyroid Scan", price: 1500 },
  { name: "Soft Tissue Scan", price: 1500 },
  { name: "Neck Scan", price: 2000 },
  { name: "Scrotal / Testicular Scan", price: 2000 },
  { name: "Doppler Ultrasound (Upper & Lower Limbs)", price: 2000 },
  { name: "Echocardiogram", price: 2000 },
  { name: "Umbilical Artery Doppler", price: 2500 },
];

export function defaultPrice(examName) {
  const exam = exams.find((e) => e.name === examName);
  return exam ? exam.price : null;
}
