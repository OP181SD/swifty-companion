import { useState } from "react";
import { fetchUser } from "../services/api";
import type { User } from "../types/user";

export function useUserSearch() {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function search(login: string) {
    if (!login) return;
    setLoading(true);
    setError(null);
    try {
      setUser(await fetchUser(login));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setUser(null);
    setError(null);
  }

  return { user, error, loading, search, reset };
}
