import express from "express";
import { authorizeRoles, isAuthenticated } from "../Middleware/auth";
import {
	getCoursesAnalytics,
	getOrdersAnalytics,
	getUsersAnalytics,
} from "../Controllers/analytics.controller";
import { updateAccessToken } from "../Controllers/user.controller";
const analyticsRouter = express.Router();

analyticsRouter.get(
	"/get-users-analytics",
	updateAccessToken,
	isAuthenticated,
	authorizeRoles("admin"),
	getUsersAnalytics
);

analyticsRouter.get(
	"/get-courses-analytics",
	updateAccessToken,
	isAuthenticated,
	authorizeRoles("admin"),
	getCoursesAnalytics
);

analyticsRouter.get(
	"/get-orders-analytics",
	updateAccessToken,
	isAuthenticated,
	authorizeRoles("admin"),
	getOrdersAnalytics
);

export default analyticsRouter;
