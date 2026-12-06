import type { FastifyRequest, FastifyReply } from "fastify";
import axios from "axios";
import { fetchImage } from "../services/image.service.ts";

const ALLOWED_HOST = "https://cdn.intra.42.fr/";

export async function getImage(
  request: FastifyRequest<{ Querystring: { url?: string } }>,
  reply: FastifyReply,
) {
  const url = request.query.url;

  if (!url || !url.startsWith(ALLOWED_HOST)) {
    return reply.status(400).send({ error: "URL invalide" });
  }

  try {
    const res = await fetchImage(url);
    reply.header("content-type", res.headers["content-type"] ?? "image/jpeg");
    return reply.send(res.data);
  } catch (error) {
    request.log.warn({ url, code: axios.isAxiosError(error) ? error.code : undefined }, "image proxy failed");
    return reply.status(502).send({ error: "Image indisponible" });
  }
}
