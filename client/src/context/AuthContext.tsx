import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { apiRequest } from "../lib/api";

export type AuthUser = {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  district: string;
  taluk: string;
  village: string;
  pincode: string;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  district: string;
  taluk: string;
  village: string;
  pincode: string;
  password: string;
  confirmPassword: string;
  latitude: number | null;
  longitude: number | null;
};

export type LoginPayload = { email: string; password: string };

export type ForgotPasswordPayload = {
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
};

type AuthValue = {
  user: AuthUser | null;
  loading: boolean;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  logout: () => Promise<void>;
  forgotPassword: (payload: ForgotPasswordPayload) => Promise<void>;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Ask the server who is logged in (the cookie is sent with the request).
  useEffect(() => {
    let active = true;
    apiRequest<{ user: AuthUser }>("/api/auth/me")
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const data = await apiRequest<{ user: AuthUser }>("/api/auth/register", { body: payload });
    setUser(data.user);
    return data.user;
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const data = await apiRequest<{ user: AuthUser }>("/api/auth/login", { body: payload });
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequest<void>("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }, []);

  const forgotPassword = useCallback(async (payload: ForgotPasswordPayload) => {
    await apiRequest<{ ok: boolean }>("/api/auth/forgot-password", { body: payload });
  }, []);

  const value = useMemo(
    () => ({ user, loading, register, login, logout, forgotPassword }),
    [user, loading, register, login, logout, forgotPassword],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
