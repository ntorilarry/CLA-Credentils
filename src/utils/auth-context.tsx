"use client";

import { User } from "@/models/response/auth-response";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (user: User, token: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const storedUser =
    typeof window !== "undefined" ? sessionStorage.getItem("user") : null;
  const storedToken =
    typeof window !== "undefined" ? sessionStorage.getItem("token") : null;

  const [user, setUser] = useState<User | null>(
    storedUser ? JSON.parse(storedUser) : null
  );
  const [token, setToken] = useState<string | null>(storedToken);
  const [isLoading] = useState(false);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
  }, []);

  const login = useCallback((user: User, accessToken: string) => {
    setUser(user);
    setToken(accessToken);
    sessionStorage.setItem("user", JSON.stringify(user));
    sessionStorage.setItem("token", accessToken);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
