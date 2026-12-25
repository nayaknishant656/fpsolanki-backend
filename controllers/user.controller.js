import { getUsers as getUsersModel } from "../models/user.model.js";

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
