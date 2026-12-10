import Icon from "./Icon";

export default function ClinicLogo({ textClass = "text-white" }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-[42px] items-center justify-center rounded-[11px] bg-role-reception text-white">
        <Icon name="logo" />
      </div>
      <div className={`text-lg font-bold ${textClass}`}>IMI Clinic</div>
    </div>
  );
}
