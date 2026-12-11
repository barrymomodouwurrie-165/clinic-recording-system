import { useState } from "react";
import { SessionContext } from "./session";
import { staffAccounts } from "../data/sampleData";
import { roleHomes } from "../config/menus";

const KEY = "imi-signed-in";

function savedId() {
  return Number(localStorage.getItem(KEY) || sessionStorage.getItem(KEY)) || null;
}

export default function SessionProvider({ children }) {
  const [accounts, setAccounts] = useState(staffAccounts);
  const [userId, setUserId] = useState(savedId);

  const account = accounts.find((a) => a.id === userId && a.active !== false);
  const user = account ? { ...account, home: roleHomes[account.role] } : null;

  function findAccount(username, password) {
    const found = accounts.find((a) => a.username === username.trim().toLowerCase() && a.active !== false);
    if (!found) return null;
    if (found.password && found.password !== password) return null;
    return found;
  }

  function signIn(found, keepSignedIn) {
    (keepSignedIn ? localStorage : sessionStorage).setItem(KEY, String(found.id));
    setUserId(found.id);
    return roleHomes[found.role];
  }

  function signOut() {
    localStorage.removeItem(KEY);
    sessionStorage.removeItem(KEY);
    setUserId(null);
  }

  function addAccount(details) {
    const id = Math.max(0, ...accounts.map((a) => a.id)) + 1;
    setAccounts((list) => [...list, { id, active: true, ...details }]);
  }

  function updateAccount(id, changes) {
    setAccounts((list) => list.map((a) => (a.id === id ? { ...a, ...changes } : a)));
  }

  const value = { user, accounts, findAccount, signIn, signOut, addAccount, updateAccount };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
