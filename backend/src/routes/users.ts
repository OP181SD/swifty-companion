import type { FastifyInstance } from "fastify";
import { getUser } from "../controllers/users.controller.ts";

export async function userRoutes(app: FastifyInstance) {
  app.get<{ Params: { login: string } }>("/api/user/:login", getUser);
}

