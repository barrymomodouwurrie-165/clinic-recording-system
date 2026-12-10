import Icon from "../../../components/Icon";

export default function DoctorFreeBanner({ nextName, lastFinished, onSendNext }) {
  return (
    <div
      role="status"
      className="flex flex-wrap items-center gap-4 rounded-2xl bg-doctor px-5 py-[18px] text-white"
    >
      <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-doctor">
        <Icon name="bell" size={24} strokeWidth={2.2} />
      </div>
      <div className="min-w-[260px] flex-1">
        <div className="text-[19px] font-bold">Dr is ready for the next patient</div>
        {lastFinished && (
          <div className="text-[15px] text-[#d8e3f5]">
            Dr finished {lastFinished} and sent her to you for payment.
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={onSendNext}
        className="min-h-14 cursor-pointer rounded-xl bg-white px-6 text-[17px] font-bold text-doctor"
      >
        Send in {nextName}
      </button>
    </div>
  );
}
