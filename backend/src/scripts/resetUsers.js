import pool from "../config/db.js";
try {
  await pool.query("DROP TABLE IF EXISTS password_reset_tokens, users");
  console.log("Auth tables dropped. Restart the server to create them again.");
} finally {
  await pool.end();
}
