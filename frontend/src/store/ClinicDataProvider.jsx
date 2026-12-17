import { useState } from "react";
import { ClinicDataContext } from "./clinicData";
import { useSession } from "./session";
import { buildBoard } from "./board";
import {
  allPatients,
  appointments,
  lastFinishedPatient,
  recentExpenses,
  sampleReports,
  todayDate,
  todayPatients,
  todayPayments,
} from "../data/sampleData";
import { currentTime, parseDate } from "../utils/dates";
import { formatDalasi } from "../utils/money";
import { CONSULTATION_FEE, exams as startingExams } from "../data/exams";
import { expenseCategories } from "../data/expenseCategories";
import { historyExpenses, historyPayments } from "../data/sampleHistory";
import { findExisting } from "../screens/admin/import/importRules";

let lastId = Date.now();
function newId() {
  lastId += 1;
  return lastId;
}

const startingVisits = todayPatients
  .filter((p) => p.stage !== "coming")
  .map((p) => ({
    patientId: p.id,
    exams: p.exams,
    label: p.exam,
    stage: p.stage,
    wait: p.wait,
    reportDone: p.stage === "pay",
    report: sampleReports[p.id],
    reportTime: sampleReports[p.id] ? "1:45pm" : "",
  }));

const startingPayments = [...historyPayments(todayDate), ...todayPayments.map((p) => ({ ...p, date: todayDate }))];
const startingExpenses = [...historyExpenses(todayDate, 50), ...recentExpenses];

export default function ClinicDataProvider({ children }) {
  const { user } = useSession();
  const who = user ? user.name : "";

  const [patients, setPatients] = useState(allPatients);
  const [visits, setVisits] = useState(startingVisits);
  const [bookings, setBookings] = useState(appointments);
  const [payments, setPayments] = useState(startingPayments);
  const [expenses, setExpenses] = useState(startingExpenses);
  const [activity, setActivity] = useState([]);
  const [closedDays, setClosedDays] = useState([]);
  const [lastFinished, setLastFinished] = useState(lastFinishedPatient);
  const [examList, setExamList] = useState(startingExams);
  const [consultationFee, setConsultationFee] = useState(CONSULTATION_FEE);
  const [categories, setCategories] = useState(expenseCategories);
  const [signatures, setSignatures] = useState({});

  const priceOf = (name) => examList.find((e) => e.name === name)?.price ?? null;

  const board = buildBoard(patients, visits, bookings, todayDate);
  const waitingCount = board.filter((p) => p.stage === "waiting").length;
  const todayClosing = closedDays.find((d) => d.date === todayDate) || null;

  function changePatient(id, change) {
    setPatients((list) => list.map((p) => (p.id === id ? change(p) : p)));
  }

  function logActivity(action, before, after) {
    setActivity((list) => [{ id: newId(), date: todayDate, time: currentTime(), who, action, before, after }, ...list]);
  }

  function addPatient(details) {
    const highest = Math.max(0, ...patients.map((p) => Number(p.clinicNo.slice(4))));
    const patient = {
      id: newId(),
      clinicNo: `IMI-${String(highest + 1).padStart(4, "0")}`,
      lastVisit: "",
      balance: 0,
      notes: "",
      pregnancy: null,
      timeline: [],
      vitals: [],
      registeredOn: todayDate,
      ...details,
    };
    setPatients((list) => [...list, patient]);
    return patient;
  }

  function updatePatient(patient) {
    changePatient(patient.id, () => patient);
  }

  function checkIn(patientId) {
    if (visits.some((v) => v.patientId === patientId)) return;
    const booking = bookings.find((b) => b.date === todayDate && b.patientId === patientId);
    const exams = booking ? [booking.exam] : [];
    setVisits((list) => [...list, { patientId, exams, label: "", stage: "waiting", wait: "just now", reportDone: false, walkIn: !booking }]);
    changePatient(patientId, (p) => ({
      ...p,
      lastVisit: todayDate,
      timeline: [{ date: todayDate, type: "visit", title: booking ? booking.exam : "Visit", detail: "Checked in" }, ...p.timeline],
    }));
  }

  function sendToDoctor(patientId) {
    if (visits.some((v) => v.stage === "doctor")) return;
    setVisits((list) => list.map((v) => (v.patientId === patientId ? { ...v, stage: "doctor" } : v)));
  }

  function setVisitExams(patientId, exams) {
    setVisits((list) => list.map((v) => (v.patientId === patientId ? { ...v, exams, label: "" } : v)));
  }

  function saveReport(patientId, report) {
    setVisits((list) => list.map((v) => (v.patientId === patientId ? { ...v, report } : v)));
  }

  function finishReport(patientId) {
    const visit = visits.find((v) => v.patientId === patientId);
    if (!visit || visit.exams.length === 0 || visit.reportDone) return;
    const report = visit.report || { measurements: {}, about: {}, exams: {} };
    const m = report.referred === "Referred" ? {} : report.measurements || {};
    const number = (value) => (value === "" || value == null ? null : Number(value));
    const reading = {
      date: todayDate,
      systolic: number(m.systolic),
      diastolic: number(m.diastolic),
      weight: number(m.weight),
      height: number(m.height),
      pulse: number(m.pulse),
    };
    const hasReading = ["systolic", "diastolic", "weight", "height", "pulse"].some((k) => reading[k] !== null);
    const reportItems = visit.exams.map((name) => ({
      date: todayDate,
      type: "report",
      title: `${name} report`,
      detail: report.exams?.[name]?.conclusion || "",
    }));
    const lmp = report.about?.lmp || "";

    setVisits((list) =>
      list.map((v) =>
        v.patientId === patientId ? { ...v, reportDone: true, reportTime: currentTime(), reportBy: user?.id ?? null } : v
      )
    );
    changePatient(patientId, (p) => ({
      ...p,
      vitals: hasReading ? [...(p.vitals || []).filter((r) => r.date !== todayDate), reading] : p.vitals || [],
      pregnancy: lmp ? { gravida: 0, para: 0, ...(p.pregnancy || {}), lmp } : p.pregnancy,
      timeline: [...reportItems, ...p.timeline],
    }));
    if (visit.stage === "doctor") finishVisit(patientId);
  }

  function finishVisit(patientId) {
    const visit = visits.find((v) => v.patientId === patientId && v.stage === "doctor");
    if (!visit || visit.exams.length === 0) return;
    const examsCost = visit.exams.reduce((sum, name) => sum + (priceOf(name) || 0), 0);
    setVisits((list) => list.map((v) => (v.patientId === patientId ? { ...v, stage: "pay" } : v)));
    changePatient(patientId, (p) => ({ ...p, balance: p.balance + examsCost }));
    setLastFinished(patients.find((p) => p.id === patientId)?.name || "");
  }

  function recordPayment(patientId, { amount, consultation, method, reference, owed, exams }) {
    const patient = patients.find((p) => p.id === patientId);
    setPayments((list) => [
      ...list,
      {
        id: newId(),
        date: todayDate,
        time: currentTime(),
        patientId,
        patient: patient.name,
        exams: exams.length > 0 ? exams.join(" + ") : "Balance",
        method,
        reference,
        amount,
        consultation,
        takenBy: who,
        newPatient: patient.registeredOn === todayDate,
      },
    ]);
    changePatient(patientId, (p) => ({
      ...p,
      balance: owed,
      timeline: [
        {
          date: todayDate,
          type: "payment",
          title: `Paid ${formatDalasi(amount)}`,
          detail: owed > 0 ? `${method} · ${formatDalasi(owed)} still owed` : method,
        },
        ...p.timeline,
      ],
    }));
    setVisits((list) => list.map((v) => (v.patientId === patientId && v.stage === "pay" ? { ...v, stage: "done" } : v)));
  }

  function bookAppointment({ date, time, patientId, exam }) {
    setBookings((list) => [...list, { id: newId(), date, time, patientId, exam }]);
  }

  function moveBooking(id, date, time) {
    setBookings((list) => list.map((b) => (b.id === id ? { ...b, date, time } : b)));
  }

  function cancelBooking(id) {
    setBookings((list) => list.filter((b) => b.id !== id));
  }

  function addExpense(expense) {
    setExpenses((list) => [...list, { ...expense, id: newId() }]);
  }

  function editExpense(id, changes) {
    const before = expenses.find((e) => e.id === id);
    const after = { ...changes, id };
    setExpenses((list) => list.map((e) => (e.id === id ? after : e)));
    logActivity("Corrected an expense", before, after);
  }

  function deleteExpense(id) {
    const before = expenses.find((e) => e.id === id);
    setExpenses((list) => list.filter((e) => e.id !== id));
    logActivity("Deleted an expense", before, null);
  }

  function saveSignature(image) {
    if (!user) return;
    setSignatures((all) => ({ ...all, [user.id]: image }));
  }

  function removeSignature() {
    if (!user) return;
    setSignatures((all) => {
      const rest = { ...all };
      delete rest[user.id];
      return rest;
    });
  }

  function addExam(name, price) {
    setExamList((list) => [...list, { name, price }]);
    logActivity("Added an exam", null, { name, price });
  }

  function changeExamPrice(name, price) {
    const before = examList.find((e) => e.name === name);
    setExamList((list) => list.map((e) => (e.name === name ? { ...e, price } : e)));
    logActivity("Changed an exam price", before, { name, price });
  }

  function changeConsultationFee(fee) {
    logActivity("Changed the consultation fee", { amount: consultationFee }, { amount: fee });
    setConsultationFee(fee);
  }

  function addCategory(name) {
    setCategories((list) => [...list, name]);
    logActivity("Added an expense category", null, { name });
  }

  function removeCategory(name) {
    setCategories((list) => list.filter((c) => c !== name));
    logActivity("Removed an expense category", { name }, null);
  }

  function importRecords(records, fileName) {
    const list = [...patients];
    const newPayments = [];
    let highest = Math.max(0, ...list.map((p) => Number(p.clinicNo.slice(4))));
    const later = (a, b) => (!a ? b : !b ? a : parseDate(a) > parseDate(b) ? a : b);
    const sorted = [...records].sort((a, b) => parseDate(a.date) - parseDate(b.date));
    sorted.forEach((r) => {
      let patient = findExisting(list, r);
      const isNew = !patient;
      if (isNew) {
        highest += 1;
        patient = {
          id: newId(),
          clinicNo: `IMI-${String(highest).padStart(4, "0")}`,
          name: r.name,
          phone: r.phone,
          sex: r.sex,
          age: r.age,
          area: r.area,
          nationality: "",
          escort: "",
          lastVisit: "",
          balance: 0,
          notes: "",
          pregnancy: null,
          timeline: [],
          vitals: [],
          registeredOn: r.date,
        };
        list.push(patient);
      }
      const items = [];
      if (r.exam) items.push({ date: r.date, type: "visit", title: r.exam, detail: r.referredBy ? `Referred by ${r.referredBy}` : "" });
      if (r.amount) items.push({ date: r.date, type: "payment", title: `Paid ${formatDalasi(r.amount)}`, detail: r.method });
      const updated = {
        ...patient,
        phone: patient.phone || r.phone,
        sex: patient.sex || r.sex,
        age: patient.age || r.age,
        area: patient.area || r.area,
        lastVisit: later(patient.lastVisit, r.date),
        timeline: [...items, ...patient.timeline].sort((a, b) => parseDate(b.date) - parseDate(a.date)),
      };
      list[list.findIndex((p) => p.id === patient.id)] = updated;
      if (r.amount) {
        newPayments.push({
          id: newId(),
          date: r.date,
          time: "",
          patientId: patient.id,
          patient: patient.name,
          exams: r.exam || "Old record",
          method: r.method,
          reference: "",
          amount: r.amount,
          consultation: 0,
          takenBy: "Imported",
          newPatient: isNew,
        });
      }
    });
    setPatients(list);
    setPayments((current) => [...newPayments, ...current]);
    logActivity("Imported an Excel file", null, { file: fileName, rows: records.length });
    return { patients: list.length - patients.length, payments: newPayments.length };
  }

  function backupData() {
    return { patients, visits, bookings, payments, expenses, activity, closedDays, examList, consultationFee, categories, signatures };
  }

  function restoreData(data) {
    setPatients(data.patients);
    setVisits(data.visits);
    setBookings(data.bookings);
    setPayments(data.payments);
    setExpenses(data.expenses);
    setActivity(data.activity);
    setClosedDays(data.closedDays);
    setExamList(data.examList);
    setConsultationFee(data.consultationFee);
    setCategories(data.categories);
    setSignatures(data.signatures || {});
  }

  function closeDay(counted) {
    setClosedDays((list) => [...list, { date: todayDate, counted, closedBy: who, time: currentTime() }]);
  }

  const value = {
    importRecords,
    examList,
    consultationFee,
    categories,
    priceOf,
    addExam,
    changeExamPrice,
    changeConsultationFee,
    addCategory,
    removeCategory,
    logActivity,
    backupData,
    restoreData,
    today: todayDate,
    patients,
    board,
    waitingCount,
    lastFinished,
    bookings,
    payments,
    expenses,
    activity,
    todayClosing,
    addPatient,
    updatePatient,
    checkIn,
    sendToDoctor,
    finishVisit,
    setVisitExams,
    saveReport,
    finishReport,
    recordPayment,
    bookAppointment,
    moveBooking,
    cancelBooking,
    addExpense,
    editExpense,
    deleteExpense,
    closeDay,
    signatures,
    saveSignature,
    removeSignature,
  };

  return <ClinicDataContext.Provider value={value}>{children}</ClinicDataContext.Provider>;
}
