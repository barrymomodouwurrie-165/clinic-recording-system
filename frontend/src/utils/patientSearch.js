export function matchesPatient(patient, search) {
  const text = search.trim().toLowerCase();
  if (!text) return false;
  const digits = text.replace(/\D/g, "");
  if (patient.name.toLowerCase().includes(text)) return true;
  if (patient.clinicNo.toLowerCase().includes(text)) return true;
  return digits.length > 0 && patient.phone.replace(/\D/g, "").includes(digits);
}
