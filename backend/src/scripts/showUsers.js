import pool from "../config/db.js";
try {
  const result = await pool.query(
    "SELECT id, name,password_hash, email, role, created_at FROM users ORDER BY id",
  );
  console.log(result.rows);
} finally {
  await pool.end();
}
