require("dotenv").config();
import express, { NextFunction, Request, Response } from "express";
export const app = express();
import cors from "cors";
import cookieParser from "cookie-parser";
import { ErrorMiddleware } from "./Middleware/error";
import UserRouter from "./Routes/user.route";
import courseRouter from "./Routes/course.route";
import orderRouter from "./Routes/order.route";
import notificationRouter from "./Routes/notification.route";
import analyticsRouter from "./Routes/analytics.route";
import layoutRouter from "./Routes/layout.route";

// Body Parser...
app.use(express.json({ limit: "50mb" }));

// Cookie Parser...
app.use(cookieParser());

// Cors Parser...['Cross Origin Resource Sharing']
app.use(
	cors({
		origin: ["http://localhost:3000"],
		credentials: true,
	})
);

// All API Routes...
app.use(
	"/api/v1",
	UserRouter,
	courseRouter,
	orderRouter,
	notificationRouter,
	analyticsRouter,
	layoutRouter,
);

// Testing API Routes...
app.get("/test", (req: Request, res: Response, next: NextFunction) => {
	res.status(200).json({
		success: true,
		message: "API is working successfully",
	});
});

// Unknown API Routes...
app.all("*", (req: Request, res: Response, next: NextFunction) => {
	const err = new Error(`Route${req.originalUrl} Not found`) as any;
	err.statusCode = 404;
	next(err);
});

app.use(ErrorMiddleware);
