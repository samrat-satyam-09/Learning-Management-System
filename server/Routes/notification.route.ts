import express from "express";
import { authorizeRoles, isAuthenticated } from "../Middleware/auth";
import {
	getNotification,
	updateNotification,
} from "../Controllers/notification.controller";
import { updateAccessToken } from "../Controllers/user.controller";
const notificationRouter = express.Router();

notificationRouter.get(
	"/get-all-notifications",
	updateAccessToken,
	isAuthenticated,
	authorizeRoles("admin"),
	getNotification
);

notificationRouter.put(
	"/update-notification/:id",
	updateAccessToken,
	isAuthenticated,
	authorizeRoles("admin"),
	updateNotification
);

export default notificationRouter;
