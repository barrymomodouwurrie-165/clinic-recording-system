const tones = {
  grey: { box: "bg-grey-soft", title: "text-ink", dot: "bg-muted" },
  amber: { box: "bg-amber-soft", title: "text-amber-dark", dot: "bg-amber" },
  blue: { box: "bg-doctor-soft", title: "text-doctor-dark", dot: "bg-doctor" },
  teal: { box: "bg-teal-soft", title: "text-teal-dark", dot: "bg-teal" },
};

export default function BoardColumn({ number, title, tone, children }) {
  const t = tones[tone];
  return (
    <div className={`flex min-w-0 flex-[1_1_240px] flex-col gap-3 rounded-2xl p-4 ${t.box}`}>
      <h3 className={`m-0 flex items-center gap-2.5 text-[17px] font-bold ${t.title}`}>
        <span
          className={`flex size-7 items-center justify-center rounded-full text-sm text-white ${t.dot}`}
        >
          {number}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}
