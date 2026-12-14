import { today } from "../data/sampleData";
import useClock, { clockTime } from "../utils/useClock";

export default function TodayLabel() {
  const now = useClock();

  return (
    <div className="flex items-center gap-2.5 text-base text-muted">
      <span>{today}</span>
      <span aria-hidden="true" className="size-1 rounded-full bg-line" />
      <time className="font-semibold text-ink tabular-nums">
        {clockTime(now)}
      </time>
    </div>
  );
}
