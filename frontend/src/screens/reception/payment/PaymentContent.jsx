import { useState } from "react";
import BillCard from "./BillCard";
import PaymentCard from "./PaymentCard";
import PaymentSaved from "./PaymentSaved";
import { useClinicData } from "../../../store/clinicData";

function startingAnswer(doctorReferral, referredBy) {
  if (doctorReferral === "Referred") return "Yes";
  if (doctorReferral === "Not referred") return "No";
  return referredBy ? "Yes" : "";
}

function doctorNoteOf(doctorReferral, referredBy) {
  if (doctorReferral === "Not referred") return "From the doctor's report: not referred";
  if (referredBy) return `From the doctor's report: referred by ${referredBy}`;
  if (doctorReferral === "Referred") return "From the doctor's report: referred";
  return "";
}

export default function PaymentContent({ patient, todayExams, doctorReferral = "", referredBy = "", onRecord }) {
  const { priceOf, consultationFee: feeAmount } = useClinicData();
  const [startingExams] = useState(() => todayExams.map((name) => ({ name, price: priceOf(name) })));
  const [startingBalance] = useState(patient.balance);
  const startingTotal = startingExams.reduce((sum, e) => sum + (e.price || 0), 0);
  const earlierBalance = Math.max(0, startingBalance - startingTotal);
  const hasExams = startingExams.length > 0;

  const [exams, setExams] = useState(startingExams);
  const [referred, setReferred] = useState(todayExams.length > 0 ? startingAnswer(doctorReferral, referredBy) : "");
  const [payment, setPayment] = useState({ method: "", reference: "", received: "" });
  const [triedToSave, setTriedToSave] = useState(false);
  const [saved, setSaved] = useState(null);

  const consultationFee = hasExams && referred === "No" ? feeAmount : 0;
  const examsTotal = exams.reduce((sum, e) => sum + (e.price || 0), 0);
  const total = examsTotal + consultationFee + earlierBalance;
  const received = Number(payment.received || 0);
  const pricesMissing = exams.some((e) => !e.price);
  const referralMissing = hasExams && !referred;

  const errors = {
    referred: triedToSave && referralMissing ? "Choose if the patient was referred." : "",
    method: triedToSave && !payment.method ? "Choose how they paid." : "",
    received: triedToSave && received === 0 ? "Enter the amount received." : "",
  };

  function changePrice(index, price) {
    setExams(exams.map((e, i) => (i === index ? { ...e, price } : e)));
  }

  function save() {
    setTriedToSave(true);
    if (pricesMissing || referralMissing || !payment.method || received === 0) return;
    const kept = Math.min(received, total);
    const result = {
      received: kept,
      method: payment.method,
      reference: payment.reference.trim(),
      owed: Math.max(0, total - received),
      consultationPaid: Math.min(kept, consultationFee),
    };
    onRecord({
      amount: result.received,
      consultation: result.consultationPaid,
      method: result.method,
      reference: result.reference,
      owed: result.owed,
      exams: exams.map((e) => e.name),
    });
    setSaved(result);
  }

  if (saved) {
    return <PaymentSaved name={patient.name} {...saved} />;
  }

  return (
    <div className="flex flex-wrap items-start gap-5">
      <div className="min-w-0 flex-[3_1_360px]">
        <BillCard
          exams={exams}
          hasExams={hasExams}
          referred={referred}
          onReferredChange={setReferred}
          consultationFee={consultationFee}
          earlierBalance={earlierBalance}
          total={total}
          onPriceChange={changePrice}
          showErrors={triedToSave}
          referredError={errors.referred}
          doctorNote={hasExams ? doctorNoteOf(doctorReferral, referredBy) : ""}
        />
      </div>
      <div className="min-w-0 flex-[2_1_320px]">
        <PaymentCard payment={payment} onChange={setPayment} total={total} errors={errors} onSave={save} />
      </div>
    </div>
  );
}
