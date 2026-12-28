import pool from "../connect_db/db.js";


// Create a new request
export const createForm = async ({
    user_id,
    title,
    details,
    priority
}) => {
    const result = await pool.query(`
        INSERT INTO public.requests (
            user_id,
            title,
            details,
            priority
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `, [user_id, title, details, priority]);

    return result.rows[0];
};


// Regular user: fetch own requests
export const getRequestsByUserId = async (userId) => {
    const result = await pool.query(`
        SELECT * FROM public.requests
        WHERE user_id = $1
        ORDER BY created_at DESC
    `, [userId]);

    return result.rows;
};


// Admin and Manager: fetch all requests
export const getAllRequests = async () => {
    const result = await pool.query(`
        SELECT
            r.*,
            u.username
        FROM public.requests r
        INNER JOIN public.users u
            ON r.user_id = u.user_id
        ORDER BY r.created_at DESC
    `);

    return result.rows;
};