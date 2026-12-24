import { createForm as createFormModel } from "../models/form.model.js";

export const createForm = async (req, res) => {
    try {
        const { title, details, priority } = req.body;
        const user_id = req.user.user_id;

        const data = await createFormModel(
            user_id,
            title,
            details,
            priority
        );

        return res.status(201).json({
            success: true,
            message: "Form created successfully",
            data,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to create form",
        });
    }
};