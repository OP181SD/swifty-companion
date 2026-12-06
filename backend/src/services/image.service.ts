import axios from "axios";
import { getValidToken } from "../auth/token.ts";

export async function fetchImage(url: string) {
  const token = await getValidToken();
  return axios.get(url, {
    headers: { Authorization: `Bearer ${token}` },
    responseType: "stream",
  });
}
