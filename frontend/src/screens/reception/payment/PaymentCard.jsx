import Card from "../../../components/Card";
import ChoiceButtons from "../../../components/ChoiceButtons";
import TextField from "../../../components/TextField";
import MoneyField from "../../../components/MoneyField";
import PaymentResult from "./PaymentResult";

export default function PaymentCard({ payment, onChange, total, errors, onSave }) {
  const set = (field) => (value) => onChange({ ...payment, [field]: value });
  const needsReference = payment.method === "Wave" || payment.method === "Bank";

  return (
    <Card title="Payment">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <ChoiceButtons
            label="How did they pay?"
            options={["Cash", "Wave", "Bank"]}
            value={payment.method}
            onChange={set("method")}
          />
          {errors.method && <div className="text-[15px] font-semibold text-owed">{errors.method}</div>}
        </div>

        {needsReference && (
          <TextField
            id="reference"
            label={`${payment.method} reference`}
            placeholder="Transaction number"
            value={payment.reference}
            onChange={set("reference")}
          />
        )}

        <MoneyField
          id="received"
          label="Amount received"
          value={payment.received}
          onChange={set("received")}
          error={errors.received}
        />

        <PaymentResult total={total} received={Number(payment.received || 0)} />

        <button
          type="button"
          onClick={onSave}
          className="min-h-14 cursor-pointer rounded-xl bg-teal text-lg font-bold text-white hover:bg-teal-dark"
        >
          Save
        </button>
      </div>
    </Card>
  );
}
