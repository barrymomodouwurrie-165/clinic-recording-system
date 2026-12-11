import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.jpeg";
import TextField from "../../components/TextField";
import { staffAccounts } from "../../data/sampleData";
import { useSession } from "../../store/session";

export default function SignIn() {
  const navigate = useNavigate();
  const { user, signIn } = useSession();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const account = staffAccounts.find(
      (a) => a.username === username.trim().toLowerCase()
    );
    if (!account) {
      setError("Wrong username or password. Please try again.");
      return;
    }
    signIn(account, keepSignedIn);
    navigate(account.home);
  }

  if (user) return <Navigate to={user.home} replace />;

  return (
    <div className="flex min-h-screen items-center justify-center bg-page p-5">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-105 flex-col gap-5 rounded-2xl border border-line-soft bg-white p-8 shadow-[0_1px_2px_rgba(20,32,29,0.08)]"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <img src={logo} alt="IMI logo" className="size-32 object-contain" />
          <div className="flex flex-col text-[19px] font-bold leading-snug tracking-wide text-teal-dark">
            <span>IMPACT MEDICAL INSTITUTE</span>
            <span>&amp; DIAGNOSTICS</span>
          </div>
        </div>

        <h1 className="m-0 text-[30px] font-bold">Sign in</h1>

        <TextField
          id="username"
          label="Username"
          value={username}
          onChange={setUsername}
          autoComplete="username"
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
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
          <div role="alert" className="text-[15px] font-semibold text-owed">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="min-h-14 cursor-pointer rounded-xl bg-teal text-lg font-bold text-white hover:bg-teal-dark"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
