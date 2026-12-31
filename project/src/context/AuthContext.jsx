import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// Demo-only auth: users are stored in localStorage until the backend is ready.
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("ats_user", null));

  const register = ({ name, email, password, role }) => {
    const users = read("ats_users", []);
    if (users.some((u) => u.email === email)) return "Email is already registered.";
    users.push({ name, email, password, role });
    localStorage.setItem("ats_users", JSON.stringify(users));
    return null;
  };

  const login = ({ email, password }) => {
    const found = read("ats_users", []).find((u) => u.email === email && u.password === password);
    if (!found) return "Invalid email or password.";
    const session = { name: found.name, email: found.email, role: found.role };
    localStorage.setItem("ats_user", JSON.stringify(session));
    setUser(session);
    return null;
  };

  const logout = () => {
    localStorage.removeItem("ats_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>;
}
