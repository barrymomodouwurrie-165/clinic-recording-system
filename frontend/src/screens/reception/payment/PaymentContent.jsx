import { useState } from "react";
import BillCard from "./BillCard";
import PaymentCard from "./PaymentCard";
import PaymentSaved from "./PaymentSaved";
import { CONSULTATION_FEE, defaultPrice } from "../../../data/exams";

export default function PaymentContent({ patient, todayExams }) {
  const startingExams = todayExams.map((name) => ({ name, price: defaultPrice(name) }));
  const startingTotal = startingExams.reduce((sum, e) => sum + (e.price || 0), 0);
  const earlierBalance = Math.max(0, patient.balance - startingTotal);
  const hasExams = startingExams.length > 0;

  const [exams, setExams] = useState(startingExams);
  const [referred, setReferred] = useState("");
  const [payment, setPayment] = useState({ method: "", reference: "", received: "" });
  const [triedToSave, setTriedToSave] = useState(false);
  const [saved, setSaved] = useState(null);

  const consultationFee = hasExams && referred === "No" ? CONSULTATION_FEE : 0;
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
    setSaved({
      received,
      method: payment.method,
      reference: payment.reference.trim(),
      owed: Math.max(0, total - received),
      consultationPaid: Math.min(received, consultationFee),
    });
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
        />
      </div>
      <div className="min-w-0 flex-[2_1_320px]">
        <PaymentCard payment={payment} onChange={setPayment} total={total} errors={errors} onSave={save} />
      </div>
    </div>
  );
}
