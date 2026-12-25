import bcrypt from "bcryptjs";
import { ensureDatabase, testConnection } from "./db.js";
import {
  createUsersTable,
  ensureAdminUser,
  adminExists,
} from "../models/userModel.js";

// .env is only used to create the first admin, after that the database wins
async function seedAdmin() {
  if (await adminExists()) return;
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required in .env");
  }
  await ensureAdminUser({
    name: ADMIN_NAME || "Admin",
    email: ADMIN_EMAIL.trim().toLowerCase(),
    passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10),
  });
}

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await seedAdmin();
}
