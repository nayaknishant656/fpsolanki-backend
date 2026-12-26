import { getAllLogsModel } from "../models/log.model.js";

export const getAllLogs = async (req, res) => {
    try {
        const logs = await getAllLogsModel();

        return res.status(200).json({
            success: true,
            message: "Activity logs fetched successfully",
            total: logs.length,
            data: logs
        });

    } catch (error) {
        console.error("Fetch Logs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch activity logs"
        });
    }
};