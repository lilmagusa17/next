import { api } from "@/lib/api";
import type { LoginResponse, User, UserCreate } from "@/lib/types";

export async function login(email: string, password: string): Promise<{
  token: string;
  user: User;
}> {
  const { token } = await api<LoginResponse>("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });

  try {
    const profile = await api<User>(
      `/user/email/${encodeURIComponent(email)}`
    );
    return { token, user: profile };
  } catch {
    return {
      token,
      user: { id: "me", email, name: email.split("@")[0] },
    };
  }
}

export async function registerUser(payload: UserCreate): Promise<User> {
  return api<User>("/user", {
    method: "POST",
    body: payload,
    auth: false,
  });
}
