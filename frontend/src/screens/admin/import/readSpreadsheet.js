async function unzip(buffer) {
  const view = new DataView(buffer);
  let end = buffer.byteLength - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("not a zip");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const files = {};
  for (let i = 0; i < count; i++) {
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(new Uint8Array(buffer, at + 46, nameLength));
    files[name] = { method, size, local };
    at += 46 + nameLength + extraLength + commentLength;
  }
  return async (name) => {
    const f = files[name];
    if (!f) return null;
    const start = f.local + 30 + view.getUint16(f.local + 26, true) + view.getUint16(f.local + 28, true);
    const bytes = new Uint8Array(buffer, start, f.size);
    if (f.method === 0) return new TextDecoder().decode(bytes);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Response(stream).text();
  };
}

function columnIndex(ref) {
  const letters = ref.replace(/\d/g, "");
  return [...letters].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
}

const textOf = (node) => [...node.getElementsByTagName("t")].map((t) => t.textContent).join("");

async function readXlsx(buffer) {
  const read = await unzip(buffer);
  const parse = (xml) => new DOMParser().parseFromString(xml, "application/xml");
  const shared = await read("xl/sharedStrings.xml");
  const strings = shared ? [...parse(shared).getElementsByTagName("si")].map(textOf) : [];
  const workbook = parse(await read("xl/workbook.xml"));
  const firstSheet = workbook.getElementsByTagName("sheet")[0];
  const relId = firstSheet?.getAttribute("r:id");
  let path = "xl/worksheets/sheet1.xml";
  const rels = await read("xl/_rels/workbook.xml.rels");
  if (rels && relId) {
    const rel = [...parse(rels).getElementsByTagName("Relationship")].find((r) => r.getAttribute("Id") === relId);
    if (rel) path = `xl/${rel.getAttribute("Target").replace(/^\/?xl\//, "")}`;
  }
  const sheet = parse(await read(path));
  return [...sheet.getElementsByTagName("row")].map((row) => {
    const cells = [];
    [...row.getElementsByTagName("c")].forEach((c) => {
      const type = c.getAttribute("t");
      const v = c.getElementsByTagName("v")[0]?.textContent ?? "";
      const value = type === "s" ? strings[Number(v)] ?? "" : type === "inlineStr" ? textOf(c) : v;
      cells[columnIndex(c.getAttribute("r"))] = value;
    });
    return Array.from(cells, (v) => (v ?? "").toString().trim());
  });
}

function readCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(cell.trim());
      cell = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell || row.length) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows;
}

export async function readSpreadsheet(file) {
  const rows = file.name.toLowerCase().endsWith(".csv")
    ? readCsv((await file.text()).replace(/^\ufeff/, ""))
    : await readXlsx(await file.arrayBuffer());
  const filled = rows.filter((r) => r.some((c) => c !== ""));
  if (filled.length < 2) throw new Error("empty");
  const width = Math.max(...filled.map((r) => r.length));
  const headers = Array.from({ length: width }, (_, i) => filled[0][i] || `Column ${i + 1}`);
  return { headers, rows: filled.slice(1).map((r) => Array.from({ length: width }, (_, i) => r[i] ?? "")) };
}
