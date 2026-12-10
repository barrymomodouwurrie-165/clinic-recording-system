export default function PatientCard({ name, right, rightClass = "", exam, children }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-xl bg-white p-3.5 shadow-[0_1px_2px_rgba(20,32,29,0.08)]">
      <div className="flex justify-between gap-2">
        <strong className="text-[17px]">{name}</strong>
        {right && <strong className={rightClass}>{right}</strong>}
      </div>
      <div className="text-[15px] text-muted">{exam}</div>
      {children}
    </div>
  );
}
