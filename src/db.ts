import pg from "pg";
import { config } from "./config.js";

const { Pool } = pg;

export const pool = config.databaseUrl
  ? new Pool({ connectionString: config.databaseUrl })
  : null;

export async function checkDatabase(): Promise<boolean> {
  if (!pool) return false;
  await pool.query("SELECT 1");
  return true;
}
