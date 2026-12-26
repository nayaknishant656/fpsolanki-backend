import pool from "../connect_db/db.js";

export const getAllLogsModel = async () => {
    const result = await pool.query(`
        SELECT
            l.*,
            u.username
        FROM public.audit_logs l
        LEFT JOIN public.users u
            ON l.user_id = u.user_id
        ORDER BY l.created_at DESC, l.log_id DESC
    `);

    return result.rows;
};