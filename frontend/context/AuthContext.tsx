"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";

type UserData = {
  username: string;
  is_admin: boolean;
  is_employee: boolean;
};

type AuthContextType = {
  user: UserData | null;
  login: (user: string, pass: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const router = useRouter();

  // Recupera usuário ao recarregar página
  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      try {
        const decoded = jwtDecode<UserData>(token);
        setUser(decoded);
      } catch {
        logout();
      }
    }
  }, []);

  async function login(username: string, pass: string) {
    try {
      const res = await fetch("http://localhost:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password: pass }),
      });

      if (!res.ok) throw new Error("Erro no login");

      const data = await res.json();

      // Salva APENAS o access token
      Cookies.set("token", data.access, { expires: 1 }); // Expira em 1 dia

      const decoded = jwtDecode<UserData>(data.access);
      setUser(decoded);

      router.push("/");
    } catch (error) {
      toast.error("Login falhou");
    }
  }

  function logout() {
    Cookies.remove("token");
    setUser(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
