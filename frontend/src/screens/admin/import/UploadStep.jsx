import { useRef, useState } from "react";
import Card from "../../../components/Card";
import { readSpreadsheet } from "./readSpreadsheet";
import { mainButton } from "../settings/styles";

export default function UploadStep({ onRead }) {
  const input = useRef(null);
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);

  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const name = file.name.toLowerCase();
    if (!name.endsWith(".xlsx") && !name.endsWith(".csv")) {
      setError(
        name.endsWith(".xls")
          ? "This is an old Excel file (.xls). Open it in Excel, choose Save As, and pick Excel Workbook (.xlsx). Then choose the new file here."
          : "Choose an Excel file (.xlsx) or a CSV file."
      );
      return;
    }
    setError("");
    setReading(true);
    try {
      onRead(file.name, await readSpreadsheet(file));
    } catch {
      setError("This file could not be read, or it has no rows. Check that it is the Patient log and try again.");
    } finally {
      setReading(false);
    }
  }

  return (
    <Card title="Upload the old Patient log">
      <p className="m-0 text-base text-muted">
        Choose the Patient log from the IMI Book Keeping spreadsheet, as an Excel file (.xlsx) or CSV. The first row must hold the
        column names. Only the first sheet is read.
      </p>
      <div>
        <button type="button" onClick={() => input.current.click()} disabled={reading} className={`${mainButton} disabled:opacity-60`}>
          {reading ? "Reading the file…" : "Choose Excel file"}
        </button>
        <input
          ref={input}
          type="file"
          accept=".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"
          onChange={pick}
          className="hidden"
          aria-label="Choose the Patient log file"
        />
      </div>
      {error && (
        <div role="alert" className="rounded-xl bg-owed-soft px-4 py-3 text-base font-semibold text-owed">
          {error}
        </div>
      )}
    </Card>
  );
}
