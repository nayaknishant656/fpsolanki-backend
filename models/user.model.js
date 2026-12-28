import pool from "../connect_db/db.js";

// Fetch all users along with their roles
export const getUsers = async () => {
    const result = await pool.query(
        `SELECT 
            u.user_id,
            u.username,
            u.role_id,
            r.role_name
         FROM public.users u
         INNER JOIN public.roles r
            ON u.role_id = r.role_id
         ORDER BY u.user_id ASC`
    );

    return result.rows;
};


// Fetch requests associated with a particular user
export const getUserById = async (userId) => {
    const result = await pool.query(
        `SELECT *
         FROM public.requests
         WHERE user_id = $1`,
        [userId]
    );

    return result.rows;
};


// Fetch role of a particular user
export const getUserRole = async (userId) => {
    const result = await pool.query(
        `SELECT
            u.user_id,
            u.username,
            u.role_id,
            r.role_name
         FROM public.users u
         INNER JOIN public.roles r
            ON u.role_id = r.role_id
         WHERE u.user_id = $1`,
        [userId]
    );

    return result.rows[0];
};