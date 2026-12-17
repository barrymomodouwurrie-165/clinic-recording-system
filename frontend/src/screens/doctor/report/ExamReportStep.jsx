import { useState } from "react";
import ReportBox from "./ReportBox";
import PicturesField from "./PicturesField";
import ExamChooser from "../my-patients/ExamChooser";

const blankExam = { findings: "", conclusion: "", advice: "", pictures: [] };

export default function ExamReportStep({ exams, walkIn, canChooseExams, reports, onExamsChange, onChange, showErrors }) {
  const [chosenTab, setChosenTab] = useState(exams[0] || "");
  const active = exams.includes(chosenTab) ? chosenTab : exams[0];
  const report = { ...blankExam, ...(reports[active] || {}) };
  const set = (field) => (value) => onChange({ ...reports, [active]: { ...report, [field]: value } });
  const missing = (name) => !(reports[name]?.conclusion || "").trim();

  return (
    <div className="flex flex-col gap-4">
      {walkIn && canChooseExams && (
        <div className="rounded-xl bg-doctor p-1">
          <ExamChooser
            chosen={exams}
            onChange={onExamsChange}
            error={showErrors && exams.length === 0 ? "Choose the exam first." : ""}
          />
        </div>
      )}

      {exams.length === 0 && !walkIn && <div className="text-base text-muted">No exam for this visit.</div>}

      {exams.length > 0 && (
        <>
          <div role="tablist" aria-label="Exams" className="flex flex-wrap gap-2">
            {exams.map((name) => {
              const selected = name === active;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setChosenTab(name)}
                  className={`min-h-12 cursor-pointer rounded-xl border-2 px-4 text-base font-bold ${
                    selected ? "border-doctor bg-doctor text-white" : "border-line bg-white text-doctor hover:border-doctor"
                  }`}
                >
                  {name}
                  {showErrors && missing(name) && <span className={selected ? "text-white" : "text-owed"}> · needs impression</span>}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" aria-label={active} className="flex flex-col gap-4">
            <ReportBox
              id={`findings-${active}`}
              label="Findings"
              rows={8}
              placeholder="e.g. URINARY BLADDER: is normally distended…"
              value={report.findings}
              onChange={set("findings")}
            />
            <ReportBox
              id={`conclusion-${active}`}
              label="Impression — one point per line (numbered on the print)"
              rows={3}
              value={report.conclusion}
              onChange={set("conclusion")}
              error={showErrors && missing(active) ? "Write the impression for this exam." : ""}
            />
            <ReportBox id={`advice-${active}`} label="Recommendations" rows={2} value={report.advice} onChange={set("advice")} />
            <PicturesField id={`pictures-${active}`} pictures={report.pictures} onChange={set("pictures")} />
          </div>
        </>
      )}
    </div>
  );
}
