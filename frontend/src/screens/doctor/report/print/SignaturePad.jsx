import { useEffect, useRef, useState } from "react";

const button = "min-h-12 cursor-pointer rounded-xl border-2 px-5 text-base font-bold";

export default function SignaturePad({ onSave, onCancel }) {
  const canvas = useRef(null);
  const drawing = useRef(false);
  const [hasInk, setHasInk] = useState(false);

  useEffect(() => {
    const ctx = canvas.current.getContext("2d");
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0b1f5c";
  }, []);

  function point(e) {
    const box = canvas.current.getBoundingClientRect();
    return {
      x: ((e.clientX - box.left) / box.width) * canvas.current.width,
      y: ((e.clientY - box.top) / box.height) * canvas.current.height,
    };
  }

  function start(e) {
    e.preventDefault();
    canvas.current.setPointerCapture(e.pointerId);
    drawing.current = true;
    const ctx = canvas.current.getContext("2d");
    const { x, y } = point(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function move(e) {
    if (!drawing.current) return;
    const ctx = canvas.current.getContext("2d");
    const { x, y } = point(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasInk(true);
  }

  function stop() {
    drawing.current = false;
  }

  function clear() {
    const ctx = canvas.current.getContext("2d");
    ctx.clearRect(0, 0, canvas.current.width, canvas.current.height);
    setHasInk(false);
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line-soft bg-white p-5">
      <div className="flex flex-col">
        <strong className="text-[19px]">Draw your signature</strong>
        <span className="text-[15px] text-muted">Use the mouse, or your finger on a touch screen. It will print on every report you finish.</span>
      </div>
      <canvas
        ref={canvas}
        width={600}
        height={180}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerLeave={stop}
        className="h-[180px] w-full max-w-[600px] touch-none rounded-xl border-2 border-dashed border-line bg-white"
        aria-label="Signature drawing area"
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={!hasInk}
          onClick={() => onSave(canvas.current.toDataURL("image/png"))}
          className={`${button} border-doctor bg-doctor text-white hover:bg-doctor-dark disabled:cursor-not-allowed disabled:opacity-40`}
        >
          Save signature
        </button>
        <button type="button" onClick={clear} className={`${button} border-line bg-white text-ink hover:border-doctor`}>
          Clear
        </button>
        <button type="button" onClick={onCancel} className={`${button} border-line bg-white text-ink hover:border-doctor`}>
          Cancel
        </button>
      </div>
    </div>
  );
}
