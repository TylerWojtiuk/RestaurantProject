export interface User {
  email: string;
}

export interface LoginResult {
  token: string;
  user: User;
}

// Simulated. Replace with POST /api/auth/login once the backend is ready.
export async function loginRequest(email: string, password: string): Promise<LoginResult> {
  if (!email || password.length < 6) throw new Error("Invalid email or password");
  return { token: "fake-token", user: { email } };
}
