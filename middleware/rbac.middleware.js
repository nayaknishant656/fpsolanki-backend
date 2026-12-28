import { getUserRole } from "../models/rbac.model.js";

export const authorize = (...allowedRoles) => {
    return async (req, res, next) => {
        try {
            // Static user ID for local testing
            const userId = 16;

            const user = await getUserRole(userId);

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found"
                });
            }

            if (!allowedRoles.includes(user.role_name)) {
                return res.status(403).json({
                    success: false,
                    message: "Access denied"
                });
            }

            req.user = user;

            next();

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Role verification failed"
            });
        }
    };
};