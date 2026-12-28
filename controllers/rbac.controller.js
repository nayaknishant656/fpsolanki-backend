import {
    getUserRole,
    getAllRoles,
    updateUserRole
} from "../models/rbac.model.js";

import { getUsers } from "../models/user.model.js";


// Get current logged-in user's role
export const getCurrentRole = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: req.user
    });
};


// Get all available roles
export const getRoles = async (req, res) => {
    try {
        const roles = await getAllRoles();

        return res.status(200).json({
            success: true,
            total: roles.length,
            data: roles
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch roles"
        });
    }
};


// Get all users with their roles
export const getUsersRoles = async (req, res) => {
    try {
        const users = await getUsers();

        return res.status(200).json({
            success: true,
            total: users.length,
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
};


// Change user's role
export const changeUserRole = async (req, res) => {
    try {
        const userId = Number(req.params.userId);
        const roleId = Number(req.body.role_id);

        if (
            !Number.isInteger(userId) ||
            userId <= 0 ||
            ![1, 2, 3].includes(roleId)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID or role ID"
            });
        }

        if (userId === req.user.user_id) {
            return res.status(400).json({
                success: false,
                message: "Cannot change your own role"
            });
        }

        const user = await updateUserRole(userId, roleId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Role updated successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update role"
        });
    }
};