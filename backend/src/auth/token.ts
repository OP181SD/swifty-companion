import axios from "axios";
import { params, options } from "../config.ts";

let accessToken: string | null = null;
let expiresAt: number = 0;


async function getToken() {
  const url = "https://api.intra.42.fr/oauth/token";

  try {
    const response = await axios.post(url, params, options);
    const data = response.data;

    accessToken = data.access_token;
    expiresAt = Date.now() + data.expires_in * 1000;
  } catch (error) {
    accessToken = null;
    expiresAt = 0;

    if (axios.isAxiosError(error)) {
      console.error(
        "Erreur lors de la récupération du token :",
        error.response?.status,
        error.message
      );
    } else {
      console.error("Erreur inattendue :", error);
    }
    throw error;
  }

}

export async function getValidToken() : Promise<string> {
  if (!accessToken || Date.now() >= expiresAt - 30_000)
    await getToken();

  if (!accessToken) {
    throw new Error("Impossible de récupérer un token valide");
  }
  return accessToken;
}
