import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("carepoint_token"))
      api
        .get("/auth/me")
        .then((r) => setUser(r.data.user))
        .catch(() => localStorage.removeItem("carepoint_token"))
        .finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  const login = async (values) => {
    const { data } = await api.post("/auth/login", values);
    localStorage.setItem("carepoint_token", data.token);
    setUser(data.user);
  };
  const register = async (values) => {
    const { data } = await api.post("/auth/register", values);
    localStorage.setItem("carepoint_token", data.token);
    setUser(data.user);
  };
  const logout = () => {
    localStorage.removeItem("carepoint_token");
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
