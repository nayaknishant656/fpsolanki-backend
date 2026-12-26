import pool from "../connect_db/db.js";

export const getUsers = async () => {
    const result = await pool.query(
        `SELECT user_id, username
         FROM public.users
         ORDER BY user_id ASC`
    );

    return result.rows;
};

export const getUserById = async (userId) => {
    const result = await pool.query(
        `SELECT *
         FROM public.requests
         WHERE user_id = $1`,
        [userId]
    );

    return result.rows;
};
