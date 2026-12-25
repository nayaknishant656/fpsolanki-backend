import { createForm as createFormModel } from "../models/form.model.js";

export const createForm = async (req, res) => {
    try {
        const { title, details, priority } = req.body;

        const user_id = 1; // Temporary testing user

        // Validate title
        if (
            typeof title !== "string" ||
            !/^.{3,100}$/.test(title.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Title must contain 3–100 characters.",
            });
        }

        // Validate details
        if (
            typeof details !== "string" ||
            !/^[\s\S]{10,1000}$/.test(details.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Details must contain 10–1000 characters.",
            });
        }

        // Validate priority
        if (!["low", "medium", "high"].includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid priority.",
            });
        }

        // Insert form data
        const data = await createFormModel(
            user_id,
            title.trim(),
            details.trim(),
            priority
        );

        return res.status(201).json({
            success: true,
            message: "Form created successfully",
            data,
        });

    } catch (error) {
        console.error("Form creation error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create form",
            error: error.message,
            code: error.code
        });
    }
};