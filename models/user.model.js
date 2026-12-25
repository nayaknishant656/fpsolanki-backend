import pool from "../connect_db/db.js";

export const getUsers = async () => {
    const result = await pool.query(
        `SELECT user_id, username
         FROM public.users
         ORDER BY user_id ASC`
    );

    return result.rows;
};
