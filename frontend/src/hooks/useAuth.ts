import { useState, useCallback } from "react";
import { AuthRequest, AuthResponse } from "../types/auth";

interface UseAuthReturn {
  user: { username: string } | null;
  token: string | null;
  expiresAt: string | null;
  loading: boolean;
  error: string | null;
  login: (data: AuthRequest) => Promise<void>;
  logout: () => void;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (data: AuthRequest) => {
    setLoading(true);
    setError(null);
    try {
      const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:8001";
      const response = await fetch(`${baseUrl}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Login failed");
      const authResponse: AuthResponse = await response.json();
      setToken(authResponse.token);
      setExpiresAt(authResponse.expiresAt);
      setUser({ username: data.username });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setExpiresAt(null);
  }, []);

  return { user, token, expiresAt, loading, error, login, logout };
}
