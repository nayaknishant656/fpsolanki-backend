import pool from "../connect_db/db.js";

export const getAllLogsModel = async () => {
    const result = await pool.query(`
        SELECT
            l.log_id,
            l.user_id,
            l.table_name,
            l.record_id,
            l.action,
            l.old_data - 'password' AS old_data,
            l.new_data - 'password' AS new_data,
            l.changed_by,
            l.created_at,
            u.username,
            u.role_id,
            r.role_name
        FROM public.audit_logs l
        LEFT JOIN public.users u
            ON l.user_id = u.user_id
        LEFT JOIN public.roles r
            ON u.role_id = r.role_id
        ORDER BY l.created_at DESC, l.log_id DESC
    `);

    return result.rows;
};