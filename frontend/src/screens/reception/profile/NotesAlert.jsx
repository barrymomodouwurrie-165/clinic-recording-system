export default function NotesAlert({ notes }) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-1 rounded-2xl border-2 border-owed bg-[#fdecea] px-5 py-4 text-owed"
    >
      <div className="text-sm font-bold uppercase tracking-wider">Important notes</div>
      <div className="text-[18px] font-bold">{notes}</div>
    </div>
  );
}
