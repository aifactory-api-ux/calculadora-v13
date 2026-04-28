import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useAuth } from "../src/hooks/useAuth";
import * as authModule from "../src/types/auth";

describe("useAuth", () => {
  const originalEnv = import.meta.env;

  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
    import.meta.env = originalEnv;
  });

  it("should initialize with null state", () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.expiresAt).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("should login successfully", async () => {
    const mockResponse: authModule.AuthResponse = {
      token: "test-token-123",
      expiresAt: "2024-12-31T23:59:59Z",
    };
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.login({
        username: "testuser",
        password: "testpass",
      });
    });

    expect(result.current.user?.username).toBe("testuser");
    expect(result.current.token).toBe("test-token-123");
    expect(result.current.expiresAt).toBe("2024-12-31T23:59:59Z");
    expect(result.current.loading).toBe(false);
  });

  it("should handle login failure", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: false,
    });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.login({
        username: "testuser",
        password: "wrongpass",
      });
    });

    expect(result.current.error).toBe("Login failed");
    expect(result.current.user).toBeNull();
  });

  it("should logout", async () => {
    const mockResponse: authModule.AuthResponse = {
      token: "test-token",
      expiresAt: "2024-12-31T23:59:59Z",
    };
    (fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.login({ username: "user", password: "pass" });
    });

    act(() => {
      result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(result.current.token).toBeNull();
    expect(result.current.expiresAt).toBeNull();
  });

  it("should handle network error during login", async () => {
    (fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(new Error("Network error"));

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.login({ username: "user", password: "pass" });
    });

    expect(result.current.error).toBe("Network error");
  });
});