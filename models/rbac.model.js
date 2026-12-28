import pool from "../connect_db/db.js";

// Fetch all available roles
export const getAllRoles = async () => {
    const result = await pool.query(`
        SELECT * FROM roles
        ORDER BY role_id
    `);

    return result.rows;
};


// Fetch role of a particular user
export const getUserRole = async (userId) => {
    const result = await pool.query(`
        SELECT
            u.user_id,
            u.username,
            u.email,
            u.role_id,
            r.role_name
        FROM users u
        INNER JOIN roles r
            ON u.role_id = r.role_id
        WHERE u.user_id = $1
    `, [userId]);

    return result.rows[0];
};


// Fetch all users along with roles
export const getUsersWithRoles = async () => {
    const result = await pool.query(`
        SELECT
            u.user_id,
            u.username,
            u.email,
            u.role_id,
            r.role_name
        FROM users u
        INNER JOIN roles r
            ON u.role_id = r.role_id
        ORDER BY u.user_id
    `);

    return result.rows;
};


// Update role of a particular user
export const updateUserRole = async (userId, roleId) => {
    const result = await pool.query(`
        UPDATE users
        SET role_id = $1
        WHERE user_id = $2
        RETURNING user_id, username, email, role_id
    `, [roleId, userId]);

    return result.rows[0];
};


// Fetch users based on role
export const getUsersByRole = async (roleName) => {
    const result = await pool.query(`
        SELECT
            u.user_id,
            u.username,
            u.email,
            r.role_name
        FROM users u
        INNER JOIN roles r
            ON u.role_id = r.role_id
        WHERE r.role_name = $1
    `, [roleName]);

    return result.rows;
};