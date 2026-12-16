import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createJobsTable, seedJobsIfEmpty } from "../models/jobModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createJobsTable();
  await seedJobsIfEmpty();
}
