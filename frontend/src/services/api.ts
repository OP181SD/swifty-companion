import type { User } from "../types/user";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000";

export const API_HEADERS = { "ngrok-skip-browser-warning": "true" };

export function imageUrl(raw: string | null): string | null {
  if (!raw) return null;
  return `${API_URL}/api/image?url=${encodeURIComponent(raw)}`;
}

export async function fetchUser(login: string): Promise<User> {
  const res = await fetch(`${API_URL}/api/user/${login}`, {
    headers: API_HEADERS,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "Erreur réseau");
  }
  return res.json();
}
