import Fastify from "fastify";
import cors from "@fastify/cors";
import { port } from "./config.ts";
import { userRoutes } from "./routes/users.ts";
import { imageRoutes } from "./routes/image.ts";

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: "*",
});

await app.register(userRoutes);
await app.register(imageRoutes);

app.listen({ port, host: "0.0.0.0" }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
