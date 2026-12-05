import pool from "../config/db.js";

export async function createPasswordResetTokensTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT UNIQUE NOT NULL,
      expires_at TIMESTAMP NOT NULL,
      used BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function createPasswordResetToken(userId, tokenHash, expiresAt) {
  await pool.query(
    "UPDATE password_reset_tokens SET used = TRUE WHERE user_id = $1 AND used = FALSE",
    [userId],
  );

  const result = await pool.query(
    `INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, expires_at, used, created_at`,
    [userId, tokenHash, expiresAt],
  );
  return result.rows[0];
}

export async function findValidResetToken(tokenHash) {
  const result = await pool.query(
    `SELECT * FROM password_reset_tokens
     WHERE token_hash = $1
       AND used = FALSE
       AND expires_at > NOW()`,
    [tokenHash],
  );
  return result.rows[0];
}

export async function markResetTokenUsed(id) {
  await pool.query("UPDATE password_reset_tokens SET used = TRUE WHERE id = $1", [
    id,
  ]);
}
