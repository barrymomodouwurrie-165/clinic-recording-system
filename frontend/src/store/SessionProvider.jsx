import { useEffect, useState } from "react";
import { SessionContext } from "./session";
import { roleHomes } from "../config/menus";
import { callApi } from "../utils/api";

const signedOut = { user: null, accounts: [] };

export default function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    callApi("GET", "session")
      .then((data) => current && setSession(data))
      .catch((e) => current && setError(e.message));
    return () => {
      current = false;
    };
  }, [attempt]);

  if (!session) {
    if (!error) return null;
    return (
      <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-4 bg-page p-5 text-center text-[17px]">
        {error}
        <button
          type="button"
          onClick={() => { setError(""); setAttempt(attempt + 1); }}
          className="min-h-13 cursor-pointer rounded-xl bg-teal px-5 text-[17px] font-bold text-white hover:bg-teal-dark"
        >
          Try again
        </button>
      </div>
    );
  }

  const { accounts } = session;
  const user = session.user ? { ...session.user, home: roleHomes[session.user.role] } : null;

  async function signIn(username, password, keepSignedIn) {
    const data = await callApi("POST", "session", { username, password, keepSignedIn });
    setSession(data);
    return roleHomes[data.user.role];
  }

  async function signOut() {
    await callApi("DELETE", "session");
    setSession(signedOut);
  }

  async function changeStaff(method, path, data) {
    try {
      return await callApi(method, path, data);
    } catch (e) {
      if (e.status === 401) setSession(signedOut);
      throw e;
    }
  }

  async function addAccount(details) {
    const added = await changeStaff("POST", "staff", details);
    setSession((s) => ({ ...s, accounts: [...s.accounts, added] }));
  }

  async function updateAccount(id, changes) {
    const saved = await changeStaff("PATCH", `staff/${id}`, changes);
    setSession((s) => ({
      user: s.user?.id === id ? saved : s.user,
      accounts: s.accounts.map((a) => (a.id === id ? saved : a)),
    }));
  }

  const value = { user, accounts, signIn, signOut, addAccount, updateAccount };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
