import type { FastifyInstance } from "fastify";
import { getImage } from "../controllers/image.controller.ts";

export async function imageRoutes(app: FastifyInstance) {
  app.get("/api/image", getImage);
}
