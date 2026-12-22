import "dotenv/config";

function numberFromEnv(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) throw new Error("Expected a positive integer environment value.");
  return parsed;
}

export const config = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  host: process.env.HOST ?? "127.0.0.1",
  port: numberFromEnv(process.env.PORT, 3000),
  databaseUrl: process.env.DATABASE_URL
};
