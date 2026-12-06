import type { FastifyRequest, FastifyReply } from "fastify";
import axios from "axios";
import { fetchUser } from "../services/users.service.ts";
import { formatUser } from "../formats/users.format.ts";

interface UserParams {
  login: string;
}

export async function getUser(
  request: FastifyRequest<{ Params: UserParams }>,
  reply: FastifyReply,
) {
  try {
    const raw = await fetchUser(request.params.login);
    return reply.send(formatUser(raw));
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        const status = error.response.status;
        const message =
          status === 404 ? "Login introuvable" : "Erreur de l'API 42";
        request.log.warn(
          { login: request.params.login, status },
          "42 API user fetch failed",
        );
        return reply.status(status).send({ error: message });
      }

      request.log.error({ login: request.params.login, code: error.code }, "42 API network error");
      return reply.status(502).send({ error: "Erreur réseau" });
    }

    request.log.error(error);
    return reply.status(500).send({ error: "Erreur interne du serveur" });
  }
}
