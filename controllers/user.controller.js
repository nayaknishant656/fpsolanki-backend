import {
    getUsers as getUsersModel,
    getUserById as getUserByIdModel,
} from "../models/user.model.js";

export const getUsers = async (req, res) => {
    try {
        const data = await getUsersModel();

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            total: data.length,
            data,
        });

    } catch (error) {
        console.error("Error fetching users:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch users",
        });
    }
};

export const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID",
            });
        }

        const data = await getUserByIdModel(Number(id));

        return res.status(200).json({
            success: true,
            message: "User requests fetched successfully",
            total: data.length,
            data,
        });

    } catch (error) {
        console.error("Error fetching user requests:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch user requests",
        });
    }
};
