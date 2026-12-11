export default function Card({ title, action, children, border = "border border-line-soft" }) {
  return (
    <section aria-label={title} className={`flex flex-col gap-3 rounded-2xl bg-white p-5 ${border}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="m-0 text-[19px] font-bold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
