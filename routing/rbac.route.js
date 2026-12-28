import express from "express";

import {
    getCurrentRole,
    getRoles,
    getUsersRoles,
    changeUserRole
} from "../controllers/rbac.controller.js";

import { authorize } from "../middleware/rbac.middleware.js";

const router = express.Router();

router.get(
    "/me",
    authorize("user", "manager", "admin"),
    getCurrentRole
);

router.get(
    "/roles",
    authorize("admin"),
    getRoles
);

router.get(
    "/users",
    authorize("admin"),
    getUsersRoles
);

router.patch(
    "/update/:userId",
    authorize("admin"),
    changeUserRole
);

export default router;