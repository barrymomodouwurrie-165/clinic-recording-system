import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import ReportPage, { ReportBlock } from "./ReportPage";
import { paginate, reportBlocks } from "./paginate";

export default function ExamReport({ header, exam, report, signature }) {
  const blocks = useMemo(() => reportBlocks(report), [report]);
  const slotRef = useRef(null);
  const [pages, setPages] = useState(null);
  const [fontsReady, setFontsReady] = useState(0);

  useEffect(() => {
    let live = true;
    document.fonts?.ready.then(() => {
      if (live) setFontsReady((n) => n + 1);
    });
    return () => {
      live = false;
    };
  }, []);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    const elements = Array.from(slot.children);
    setPages(paginate(blocks, elements, slot.clientHeight));
  }, [blocks, fontsReady]);

  const shown = pages || [blocks];

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed top-0 left-[-10000px] invisible print:hidden">
        <ReportPage header={header} exam={exam} signature={signature} pageNumber={1} pageCount={1} slotRef={slotRef}>
          {blocks.map((block, i) => (
            <div key={i} className="shrink-0">
              <ReportBlock block={block} />
            </div>
          ))}
        </ReportPage>
      </div>

      {shown.map((page, p) => (
        <ReportPage key={p} header={header} exam={exam} signature={signature} pageNumber={p + 1} pageCount={shown.length}>
          {page.map((block, i) => (
            <div key={i} className="shrink-0">
              <ReportBlock block={block} />
            </div>
          ))}
        </ReportPage>
      ))}
    </>
  );
}
