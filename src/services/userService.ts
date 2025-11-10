import { api } from "@/lib/api";
import type { User, UserCreate, UserUpdate } from "@/lib/types";

type MaybeUserResponse = User | "" | null | undefined;

const normalizeUser = (payload: MaybeUserResponse): User | null => {
  if (!payload || payload === "") {
    return null;
  }
  return payload as User;
};

export async function listUsers(): Promise<User[]> {
  return api<User[]>("/user");
}

export async function getUserById(id: string): Promise<User | null> {
  const result = await api<User | "">(`/user/${id}`);
  return normalizeUser(result);
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await api<User | "">(
    `/user/email/${encodeURIComponent(email)}`
  );
  return normalizeUser(result);
}

export async function createUser(input: UserCreate): Promise<User> {
  return api<User>("/user", { method: "POST", body: input, auth: false });
}

export async function updateUser(
  id: string,
  patch: UserUpdate
): Promise<User> {
  return api<User>(`/user/${id}`, {
    method: "PATCH",
    body: patch,
  });
}

export async function removeUser(id: string): Promise<void> {
  await api<void>(`/user/${id}`, { method: "DELETE" });
}
