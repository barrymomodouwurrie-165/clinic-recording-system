import logo from "../../../../assets/report-logo.png";
import photo from "../../../../assets/report-photo.jpg";
import { linesOf } from "./reportPrint";

const GREEN = "#00B050";
const TEAL = "#3DCBBA";
const DARK = "#225060";
const serif = { fontFamily: '"Bookman Old Style", "Book Antiqua", Georgia, serif' };
const body = { fontFamily: '"Times New Roman", Times, serif' };
const brand = { fontFamily: '"Berlin Sans FB Demi", "Berlin Sans FB", "Arial Black", Arial, sans-serif' };
const gothic = { fontFamily: '"Century Gothic", "Avenir", Arial, sans-serif' };

function ColourBar({ className = "" }) {
  return (
    <div className={`flex h-[8px] ${className}`}>
      <div className="flex-1" style={{ background: GREEN }} />
      <div className="w-[73px] shrink-0" style={{ background: TEAL }} />
      <div className="w-[73px] shrink-0" style={{ background: DARK }} />
    </div>
  );
}

function Detail({ label, value, strong }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-1">
      <span className="font-bold">{label}</span>
      <span className={strong ? "font-bold" : ""}>: {value}</span>
    </div>
  );
}

export default function ReportPage({ header, exam, report, signature }) {
  const impression = linesOf(report.conclusion);

  return (
    <article
      className="report-page relative mx-auto flex h-[11in] w-[8.5in] flex-col overflow-hidden bg-white text-black shadow-lg print:shadow-none"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <header className="flex items-start justify-between px-[48px] pt-[18px]">
        <div className="flex items-center gap-2">
          <img src={logo} alt="" className="h-[118px] w-[150px] object-contain" />
          <div className="text-[38px] leading-[1.05] font-bold" style={{ ...brand, color: GREEN }}>
            IMPACT
            <br />
            MEDICAL
            <br />
            INSTITUTE
          </div>
        </div>
        <div className="pt-[24px] text-[13px] leading-[1.45]" style={gothic}>
          <div>
            <strong>LOCATION:</strong> Manjai-kunda, along the new road
          </div>
          <div className="pl-[74px]">Sserekunda, Gambia</div>
          <div>
            <strong>TEL</strong> : +220 2587773, 3477063
          </div>
          <div>
            <strong>WHATSAPP :</strong> +220 2587773
          </div>
          <div>
            <strong>EMAIL</strong>: impactmedicalinstitute@gmail.com
          </div>
          <div className="mt-[2px] -mr-[24px]">
            <ColourBar />
          </div>
        </div>
      </header>

      <ColourBar className="mx-[24px] mt-[6px]" />

      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-[340px] left-1/2 w-[620px] -translate-x-1/2 opacity-[0.13]"
      />

      <section className="relative flex gap-3 pt-[4px] pr-[24px] pl-[24px]">
        <img src={photo} alt="" className="h-[120px] w-[110px] object-cover" />
        <div className="flex flex-1 flex-col text-[15px]">
          <div className="text-[16px] font-bold">
            {header.name}
            <span className="ml-5">({header.id})</span>
          </div>
          <div>{header.address}</div>
          <div className="mt-[14px] grid grid-cols-2 gap-x-6 gap-y-[2px] border-t-2 border-black pt-[4px]">
            <Detail label="Age/Gender" value={header.ageGender} />
            <Detail label="Medical ID" value={header.medicalId} />
            <Detail label="Referred By" value={header.referredBy} />
            <Detail label="Procedure" value={exam.toUpperCase()} strong />
            <div />
            <Detail label="Report Date" value={header.reportDate} />
          </div>
        </div>
      </section>

      <div className="relative mx-[24px] mt-[4px] border-y-[3px] border-black bg-[#BFBFBF] py-[2px] text-center text-[21px] font-bold">
        REPORT ON ULTRA SOUND SCAN
      </div>

      <section className="relative flex flex-1 flex-col px-[96px] pt-[28px] text-[16px] leading-[1.35]" style={body}>
        <h2 className="m-0 mb-[10px] text-[18.7px] font-bold">
          FINDINGS:
        </h2>
        <div className="whitespace-pre-line">{report.findings}</div>

        <h2 className="m-0 mt-[28px] mb-[8px] text-[16px] font-bold">
          IMPRESSION: Ultrasound findings are suggestive of:
        </h2>
        {impression.length > 0 && (
          <ol className="m-0 list-decimal pl-[170px] font-bold">
            {impression.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        )}

        <p className="m-0 mt-[36px] font-bold">
          Recommendations: {report.advice}
        </p>

        <div className="mt-auto mb-[110px] flex items-end justify-end gap-2 pr-[10px] text-[21px] font-bold italic" style={serif}>
          <span>Sonologist:</span>
          {signature ? (
            <img src={signature} alt="Sonologist's signature" className="mb-[-10px] h-[60px] max-w-[220px] object-contain" />
          ) : (
            <span>….…………………….</span>
          )}
        </div>
      </section>

      <ColourBar className="mx-[24px]" />
      <div className="flex justify-end px-[40px] pt-[8px] pb-[22px] text-[14px] tracking-[0.2em]" style={{ ...gothic, color: "#8496B0" }}>
        Page <span className="ml-2 tracking-normal text-[#323E4F]">1 | 1</span>
      </div>
    </article>
  );
}
