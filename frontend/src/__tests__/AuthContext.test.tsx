import { act, renderHook } from "@testing-library/react";
import { AuthProvider, useAuth } from "../context/AuthContext";

beforeEach(() => localStorage.clear());
const setup = () => renderHook(() => useAuth(), { wrapper: AuthProvider });

test("logs in, saves to localStorage and logs out", async () => {
  const { result } = setup();
  await act(() => result.current.login("a@b.com", "secret1"));
  expect(result.current.user?.email).toBe("a@b.com");
  expect(localStorage.getItem("auth")).toContain("fake-token");
  act(() => result.current.logout());
  expect(result.current.user).toBeNull();
  expect(localStorage.getItem("auth")).toBeNull();
});

test("rejects a short password", async () => {
  const { result } = setup();
  await expect(result.current.login("a@b.com", "123")).rejects.toThrow("Invalid email or password");
});
