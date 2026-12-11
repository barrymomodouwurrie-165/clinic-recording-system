import { useState } from "react";
import AppLayout from "../../../components/layout/AppLayout";
import Card from "../../../components/Card";
import ImportSteps from "./ImportSteps";
import UploadStep from "./UploadStep";
import MatchStep from "./MatchStep";
import CheckStep from "./CheckStep";
import { checkRow, countPatients, guessColumns } from "./importRules";
import { today } from "../../../data/sampleData";
import { useClinicData } from "../../../store/clinicData";
import { parseDate } from "../../../utils/dates";
import { mainButton } from "../settings/styles";

export default function ImportExcel() {
  const { today: todayDate, examList, patients, importRecords } = useClinicData();
  const thisYear = parseDate(todayDate).getUTCFullYear();
  const years = Array.from({ length: 6 }, (_, i) => thisYear - i);
  const [step, setStep] = useState(0);
  const [fileName, setFileName] = useState("");
  const [sheet, setSheet] = useState(null);
  const [columns, setColumns] = useState({});
  const [fallbackYear, setFallbackYear] = useState(thisYear);
  const [fixes, setFixes] = useState({});
  const [skipped, setSkipped] = useState([]);
  const [result, setResult] = useState(null);

  const checked = sheet
    ? sheet.rows.map((cells, i) => {
        const line = i + 2;
        const fix = fixes[line];
        let row = cells;
        if (fix) {
          row = [...cells];
          const put = (key, value) => columns[key] !== null && columns[key] !== undefined && (row[columns[key]] = value);
          put("name", fix.name);
          put("phone", fix.phone);
          put("date", fix.date);
        }
        const phoneText = columns.phone === null || columns.phone === undefined ? "" : cells[columns.phone];
        return { line, phoneText, skipped: skipped.includes(line), ...checkRow(row, columns, fallbackYear, todayDate, examList) };
      })
    : [];
  const ready = checked.filter((r) => !r.problems.length && !r.skipped).map((r) => r.record);

  function read(name, data) {
    setFileName(name);
    setSheet(data);
    setColumns(guessColumns(data.headers));
    setFixes({});
    setSkipped([]);
    setStep(1);
  }

  function finish() {
    setResult({ rows: ready.length, ...importRecords(ready, fileName) });
    setStep(3);
  }

  function restart() {
    setSheet(null);
    setResult(null);
    setStep(0);
  }

  return (
    <AppLayout active="import">
      <header>
        <div className="text-base text-muted">{today}</div>
        <h1 className="mt-1 mb-0 text-[32px] font-bold">Import Excel</h1>
      </header>
      <ImportSteps current={step} />

      {step === 0 && <UploadStep onRead={read} />}
      {step === 1 && (
        <MatchStep
          fileName={fileName}
          sheet={sheet}
          columns={columns}
          onColumns={setColumns}
          fallbackYear={fallbackYear}
          onFallbackYear={setFallbackYear}
          years={years}
          onBack={restart}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && (
        <CheckStep
          checked={checked}
          counts={countPatients(ready, patients)}
          today={todayDate}
          onFix={(line, fix) => setFixes({ ...fixes, [line]: fix })}
          onSkip={(line) => setSkipped([...skipped, line])}
          onUnskip={(line) => setSkipped(skipped.filter((l) => l !== line))}
          onBack={() => setStep(1)}
          onImport={finish}
        />
      )}
      {step === 3 && result && (
        <Card title="Import finished" border="border-2 border-role-admin">
          <p role="status" className="m-0 text-[17px]">
            Imported <strong>{result.rows}</strong> rows from {fileName}: <strong>{result.patients}</strong> new patients and{" "}
            <strong>{result.payments}</strong> payments. The payments now show in Reports.
          </p>
          <div>
            <button type="button" onClick={restart} className={mainButton}>
              Import another file
            </button>
          </div>
        </Card>
      )}
    </AppLayout>
  );
}
