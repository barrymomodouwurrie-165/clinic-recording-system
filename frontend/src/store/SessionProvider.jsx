import { useState } from "react";
import { SessionContext } from "./session";
import { staffAccounts } from "../data/sampleData";

const KEY = "imi-signed-in";

function savedUser() {
  const username = localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
  return staffAccounts.find((a) => a.username === username) || null;
}

export default function SessionProvider({ children }) {
  const [user, setUser] = useState(savedUser);

  function signIn(account, keepSignedIn) {
    (keepSignedIn ? localStorage : sessionStorage).setItem(KEY, account.username);
    setUser(account);
  }

  function signOut() {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    setUser(null);
  }

  return <SessionContext.Provider value={{ user, signIn, signOut }}>{children}</SessionContext.Provider>;
}
