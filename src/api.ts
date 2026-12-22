import Fastify from "fastify";
import { config } from "./config.js";
import { checkDatabase, pool } from "./db.js";

const app = Fastify({ logger: true });

app.get("/health", async () => ({
  status: "ok",
  service: "epoch-api",
  mode: "source-scaffold"
}));

app.get("/ready", async (_request, reply) => {
  try {
    const database = await checkDatabase();
    return { ready: true, database: database ? "connected" : "not_configured" };
  } catch {
    return reply.code(503).send({ ready: false, database: "unavailable" });
  }
});

async function start(): Promise<void> {
  await app.listen({ host: config.host, port: config.port });
}

async function shutdown(): Promise<void> {
  await app.close();
  await pool?.end();
}

process.on("SIGINT", () => void shutdown().then(() => process.exit(0)));
process.on("SIGTERM", () => void shutdown().then(() => process.exit(0)));

void start();
