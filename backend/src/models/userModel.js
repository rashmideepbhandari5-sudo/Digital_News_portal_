import pool from "../config/db.js";

const PUBLIC_COLUMNS = "id, name, email, phone, role";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id               SERIAL PRIMARY KEY,
      name             VARCHAR(100) NOT NULL,
      email            VARCHAR(255) UNIQUE NOT NULL,
      password         TEXT NOT NULL,
      role             VARCHAR(20) NOT NULL DEFAULT 'reader'
                       CHECK (role IN ('reader', 'journalist', 'admin')),
      reset_token_hash VARCHAR(64),
      reset_expires_at TIMESTAMPTZ
    )
  `);
  await pool.query(
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS phone VARCHAR(20)",
  );
}

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser(name, email, passwordHash, phone = null) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password, phone)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, phone],
  );
  return result.rows[0];
}

export async function ensureAdminUser({ name, email, passwordHash }) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO NOTHING
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash],
  );
  return result.rows[0];
}

export async function adminExists() {
  const result = await pool.query(
    "SELECT 1 FROM users WHERE role = 'admin' LIMIT 1",
  );
  return result.rowCount > 0;
}

export async function listUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id`,
  );
  return result.rows;
}

export async function updateUser(id, { name, email, phone }) {
  // COALESCE keeps the old value for fields that were not sent
  const result = await pool.query(
    `UPDATE users
     SET name = COALESCE($2, name),
         email = COALESCE($3, email),
         phone = COALESCE($4, phone)
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [id, name, email, phone],
  );
  return result.rows[0];
}

export async function setPasswordResetToken(email, tokenHash, expiresAt) {
  const result = await pool.query(
    `UPDATE users
     SET reset_token_hash = $2, reset_expires_at = $3
     WHERE email = $1`,
    [email, tokenHash, expiresAt],
  );
  return result.rowCount > 0;
}

export async function findByResetToken(tokenHash) {
  const result = await pool.query(
    `SELECT id
     FROM users
     WHERE reset_token_hash = $1
       AND reset_expires_at > NOW()`,
    [tokenHash],
  );
  return result.rows[0];
}

export async function updatePassword(userId, passwordHash) {
  const result = await pool.query(
    `UPDATE users
     SET password = $2, reset_token_hash = NULL, reset_expires_at = NULL
     WHERE id = $1`,
    [userId, passwordHash],
  );
  return result.rowCount > 0;
}
