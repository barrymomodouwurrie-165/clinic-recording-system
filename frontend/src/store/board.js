function minutesOf(time) {
  const [, hours, mins, half] = time.match(/(\d+):(\d+)(am|pm)/);
  return (Number(hours) % 12) * 60 + Number(mins) + (half === "pm" ? 720 : 0);
}

export function buildBoard(patients, visits, bookings, today) {
  const nameOf = (id) => patients.find((p) => p.id === id)?.name || "";
  const balanceOf = (id) => patients.find((p) => p.id === id)?.balance || 0;
  const visitIds = visits.map((v) => v.patientId);

  const coming = bookings
    .filter((b) => b.date === today && !visitIds.includes(b.patientId))
    .sort((a, b) => minutesOf(a.time) - minutesOf(b.time))
    .map((b) => ({ id: b.patientId, name: nameOf(b.patientId), time: b.time, exam: b.exam, stage: "coming" }));

  const checkedIn = visits.map((v) => ({
    id: v.patientId,
    name: nameOf(v.patientId),
    exam: v.label || v.exams.join(" + ") || "Walk-in — the doctor will choose the exam",
    exams: v.exams,
    wait: v.wait,
    stage: v.stage,
    reportDone: v.reportDone,
    reportTime: v.reportTime || "",
    reportBy: v.reportBy ?? null,
    walkIn: Boolean(v.walkIn),
    report: v.report || null,
    due: balanceOf(v.patientId),
  }));

  return [...coming, ...checkedIn];
}
