import { createContext, useContext, useState, useEffect } from "react";
import api from "../api/axios";

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("admin_token");
      const storedAdmin = localStorage.getItem("admin_user");

      if (token && storedAdmin) {
        try {
          setAdmin(JSON.parse(storedAdmin));
          const { data } = await api.get("/auth/me");
          if (data.user.role !== "admin") {
            throw new Error("Not an admin");
          }
          setAdmin(data.user);
          localStorage.setItem("admin_user", JSON.stringify(data.user));
        } catch {
          localStorage.removeItem("admin_token");
          localStorage.removeItem("admin_user");
          setAdmin(null);
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/admin-login", { email, password });
    localStorage.setItem("admin_token", data.token);
    localStorage.setItem("admin_user", JSON.stringify(data.user));
    setAdmin(data.user);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
};
