import { useRef } from "react";

function readFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, src: reader.result });
    reader.readAsDataURL(file);
  });
}

export default function PicturesField({ id, pictures, onChange }) {
  const inputRef = useRef(null);

  async function addFiles(files) {
    const added = await Promise.all([...files].filter((f) => f.type.startsWith("image/")).map(readFile));
    onChange([...pictures, ...added]);
    inputRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-base font-semibold">Scan pictures</span>
      {pictures.length > 0 && (
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3 p-0">
          {pictures.map((p, i) => (
            <li key={`${p.name}-${i}`} className="flex flex-col gap-2 rounded-xl border border-line-soft p-2">
              <img src={p.src} alt={`Scan picture ${i + 1}`} className="aspect-square w-full rounded-lg bg-ink object-contain" />
              <button
                type="button"
                onClick={() => onChange(pictures.filter((_, n) => n !== i))}
                className="min-h-11 cursor-pointer rounded-xl border-2 border-line bg-white text-[15px] font-semibold text-owed hover:border-owed"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(e) => addFiles(e.target.files)}
      />
      <label
        htmlFor={id}
        className="flex min-h-13 w-fit cursor-pointer items-center rounded-xl border-2 border-dashed border-doctor bg-white px-5 text-base font-bold text-doctor hover:bg-doctor-soft"
      >
        {pictures.length > 0 ? "Add more pictures" : "Add scan pictures"}
      </label>
    </div>
  );
}
