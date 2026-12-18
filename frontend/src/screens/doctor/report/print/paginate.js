import { linesOf } from "./reportPrint";

export function reportBlocks(report) {
  const blocks = [{ kind: "heading", text: "FINDINGS:" }];
  const findings = (report.findings || "").replace(/\s+$/, "").split("\n");
  findings.forEach((line) => {
    if (line.trim()) blocks.push({ kind: "text", text: line, split: true });
    else if (report.findings?.trim()) blocks.push({ kind: "text", text: "\u00a0" });
  });
  blocks.push({ kind: "subheading", text: "IMPRESSION: Ultrasound findings are suggestive of:" });
  linesOf(report.conclusion).forEach((line, i) => {
    blocks.push({ kind: "item", text: line, number: i + 1, split: true });
  });
  blocks.push({ kind: "advice", text: `Recommendations: ${report.advice || ""}`, split: true });
  blocks[0].first = true;
  return blocks;
}

function textNodeOf(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  return walker.nextNode();
}

function charRect(node, index) {
  const range = document.createRange();
  range.setStart(node, index);
  range.setEnd(node, index + 1);
  const rects = range.getClientRects();
  return rects[rects.length - 1] || range.getBoundingClientRect();
}

function firstCharBelow(node, from, limit) {
  let low = from;
  let high = node.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (charRect(node, mid).bottom > limit + 0.5) high = mid;
    else low = mid + 1;
  }
  return low;
}

const KEEP_WITH_NEXT = 44;

export function paginate(blocks, elements, available) {
  const pages = [[]];
  let room = available;

  const newPage = () => {
    pages.push([]);
    room = available;
  };
  const place = (block, height) => {
    const page = pages[pages.length - 1];
    page.push({ ...block, first: page.length === 0 });
    room -= height;
  };

  blocks.forEach((block, i) => {
    const element = elements[i];
    const box = element.getBoundingClientRect();
    const isHeading = block.kind === "heading" || block.kind === "subheading";
    const needed = isHeading ? box.height + KEEP_WITH_NEXT : box.height;

    if (needed <= room) {
      place(block, box.height);
      return;
    }

    if (!block.split) {
      if (pages[pages.length - 1].length > 0) newPage();
      place(block, box.height);
      return;
    }

    const node = textNodeOf(element);
    let start = 0;
    let top = box.top;
    let part = 0;

    while (true) {
      const rest = box.bottom - top;
      const piece = { ...block, text: block.text.slice(start), number: part === 0 ? block.number : undefined };
      if (rest <= room) {
        place(piece, rest);
        return;
      }
      const cut = firstCharBelow(node, start, top + room);
      if (cut <= start || !block.text.slice(start, cut).trim()) {
        if (pages[pages.length - 1].length === 0) {
          place(piece, rest);
          return;
        }
        newPage();
        continue;
      }
      place({ ...piece, text: block.text.slice(start, cut).trimEnd() }, room);
      newPage();
      let next = cut;
      while (next < block.text.length && /\s/.test(block.text[next])) next += 1;
      if (next >= block.text.length) return;
      top = charRect(node, next).top;
      start = next;
      part += 1;
    }
  });

  return pages;
}
