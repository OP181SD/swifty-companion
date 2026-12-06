import axios from "axios";
import { getValidToken } from "../auth/token.ts";

export async function fetchUser(login: string) {
  const url = `https://api.intra.42.fr/v2/users/${login}`;
  const token = await getValidToken();
  const response = await axios.get(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}
