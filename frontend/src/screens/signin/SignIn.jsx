import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpeg";
import { useSession } from "../../store/session";

const pulsePath =
  "M0 60 H140 L155 60 L165 30 L178 95 L192 10 L206 110 L218 45 L228 60 H360 L372 60 L380 42 L390 80 L398 60 H600";

function PulseLine({ className }) {
  return (
    <svg viewBox="0 0 600 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d={pulsePath} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function IconField({ id, label, icon, type = "text", value, onChange, autoComplete, hasError }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      <div
        className={`flex min-h-13 items-center gap-3 rounded-xl border-2 bg-white px-4 text-muted transition-colors focus-within:border-teal focus-within:text-teal focus-within:ring-4 focus-within:ring-teal-soft ${
          hasError ? "border-owed" : "border-line"
        }`}
      >
        {icon}
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={hasError ? true : undefined}
          className="min-h-12 w-full bg-transparent text-[17px] text-ink outline-none"
        />
      </div>
    </div>
  );
}

export default function SignIn() {
  const navigate = useNavigate();
  const { user, signIn } = useSession();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      navigate(await signIn(username, password, keepSignedIn));
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  }

  if (user) return <Navigate to={user.home} replace />;

  return (
    <div className="flex min-h-screen flex-col bg-page lg:flex-row">
      <aside className="relative flex flex-col items-center justify-center overflow-hidden bg-linear-to-br from-teal-dark via-menu to-[#0a1f1b] px-8 py-10 text-center text-white lg:w-[46%] lg:py-16">
        <div className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-teal/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-40 size-[28rem] rounded-full bg-[#2bb5a0]/20 blur-3xl" />
        <PulseLine className="pointer-events-none absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2 text-white/[0.07]" />

        <div className="relative flex flex-col items-center gap-6">
          <div className="rounded-full bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.35)] ring-8 ring-white/10">
            <img src={logo} alt="IMI logo" className="size-28 rounded-full object-contain lg:size-40" />
          </div>
          <div className="flex flex-col gap-1 text-[22px] leading-snug font-bold tracking-wide lg:text-[28px]">
            <span>IMPACT MEDICAL INSTITUTE</span>
            <span className="text-[#7fd8c6]">&amp; DIAGNOSTICS</span>
          </div>
          <PulseLine className="h-8 w-56 text-[#4cc3ad]" />
        </div>
      </aside>

      <main className="flex flex-1 items-center justify-center p-5 lg:p-10">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-105 flex-col gap-5 rounded-3xl border border-line-soft bg-white p-8 shadow-[0_24px_60px_-20px_rgba(15,43,38,0.25)] lg:p-10"
        >
          <div className="flex flex-col gap-1">
            <h1 className="m-0 text-[30px] font-bold">Welcome back</h1>
            <p className="m-0 text-base text-muted">Sign in to continue to the clinic.</p>
          </div>

          <IconField
            id="username"
            label="Username"
            icon={<UserIcon />}
            value={username}
            onChange={setUsername}
            autoComplete="username"
            hasError={!!error}
          />
          <IconField
            id="password"
            label="Password"
            type="password"
            icon={<LockIcon />}
            value={password}
            onChange={setPassword}
            autoComplete="current-password"
            hasError={!!error}
          />

          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base">
            <input
              type="checkbox"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
              className="size-6 accent-teal"
            />
            Keep me signed in
          </label>

          {error && (
            <div role="alert" className="rounded-xl bg-owed-soft px-4 py-3 text-[15px] font-semibold text-owed">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="min-h-14 cursor-pointer rounded-xl bg-linear-to-r from-teal to-[#138a75] text-lg font-bold text-white shadow-[0_10px_24px_-10px_rgba(14,107,92,0.8)] transition hover:-translate-y-px hover:from-teal-dark hover:to-teal active:translate-y-0"
          >
            Sign in
          </button>
        </form>
      </main>
    </div>
  );
}
