import pool from "../connect_db/db.js";

export const User = {
  async findByEmail(email) {
    const result = await pool.query(
      "SELECT user_id, username, email, password, created_at FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1",
      [email.trim()]
    );
    return result.rows[0] || null;
  },
};
