import pool from "../connect_db/db.js";

export const createForm = async (
    user_id,
    title,
    details,
    priority
) => {

    const query = `
        INSERT INTO public.requests (
            user_id,
            title,
            details,
            priority
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *;
    `;

    const values = [
        user_id,
        title,
        details,
        priority
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};