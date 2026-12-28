import {
    createForm as createFormModel,
    getRequestsByUserId as getRequestsByUserIdModel,
    getAllRequests as getAllRequestsModel
} from "../models/form.model.js";


// Create a new request
export const createForm = async (req, res) => {
    try {
        const { title, details, priority } = req.body;
        const user_id = req.user.user_id;

        if (!title?.trim() || !details?.trim() || !priority) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!["low", "medium", "high"].includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority"
            });
        }

        const request = await createFormModel({
            user_id,
            title,
            details,
            priority
        });

        return res.status(201).json({
            success: true,
            message: "Request created successfully",
            data: request
        });

    } catch (error) {
        console.error("Create request error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create request"
        });
    }
};


// Fetch own requests — User, Manager and Admin
export const getRequestsByUserId = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const requests = await getRequestsByUserIdModel(userId);

        return res.status(200).json({
            success: true,
            message: "User requests fetched successfully",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        console.error("Fetch user requests error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch user requests"
        });
    }
};


// Fetch all requests — Admin and Manager
export const getAllRequests = async (req, res) => {
    try {
        const requests = await getAllRequestsModel();

        return res.status(200).json({
            success: true,
            message: "All requests fetched successfully",
            total: requests.length,
            data: requests
        });

    } catch (error) {
        console.error("Fetch all requests error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch all requests"
        });
    }
};