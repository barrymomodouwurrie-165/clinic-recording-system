import { useState } from "react";
import { cancelButton, editButton, saveButton } from "./editButtons";

export default function NotesCard({ notes, canEdit, onSave }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(notes);

  function startEditing() {
    setText(notes);
    setEditing(true);
  }

  function save() {
    onSave(text.trim());
    setEditing(false);
  }

  if (editing) {
    return (
      <section aria-label="Important notes" className="flex flex-col gap-3 rounded-2xl border-2 border-owed bg-white p-5">
        <label htmlFor="important-notes" className="text-[19px] font-bold text-owed">
          Important notes
        </label>
        <span className="text-[15px] text-muted">Allergies and medical conditions. Everyone sees these in red.</span>
        <textarea
          id="important-notes"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. Allergic to penicillin. Diabetic."
          className="rounded-xl border-2 border-line bg-white px-4 py-3 text-[17px] outline-none placeholder:text-muted focus:border-doctor"
        />
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={save} className={saveButton}>
            Save notes
          </button>
          <button type="button" onClick={() => setEditing(false)} className={cancelButton}>
            Cancel
          </button>
        </div>
      </section>
    );
  }

  if (!notes) {
    return (
      <section aria-label="Important notes" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line-soft bg-white p-5">
        <span className="text-[17px] text-muted">No allergies or important notes.</span>
        {canEdit && (
          <button type="button" onClick={startEditing} className={editButton}>
            Add notes
          </button>
        )}
      </section>
    );
  }

  return (
    <section
      role="alert"
      aria-label="Important notes"
      className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border-2 border-owed bg-[#fdecea] px-5 py-4 text-owed"
    >
      <div className="flex flex-col gap-1">
        <div className="text-sm font-bold uppercase tracking-wider">Important notes</div>
        <div className="text-[18px] font-bold">{notes}</div>
      </div>
      {canEdit && (
        <button type="button" onClick={startEditing} className={editButton}>
          Edit notes
        </button>
      )}
    </section>
  );
}
