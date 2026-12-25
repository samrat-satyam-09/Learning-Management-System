import { Request, Response, NextFunction } from "express";
import ErrorHandler from "../utils/ErrorHandler";
import { CacheAsyncError } from "../Middleware/CatchAsyncError";
import { genrateLast12MonthsData } from "../utils/analytics.genrator";
import userModel from "../models/user.model";
import CourseModel from "../models/course.model";
import OrderModel from "../models/order.Model";

// Get Users analytics  --Only for admin.
export const getUsersAnalytics = CacheAsyncError(
	async (req: Request, res: Response, next: NextFunction) => {
		try {
			const users = await genrateLast12MonthsData(userModel);
			res.status(200).json({
				success: true,
				users,
			});
		} catch (error: any) {
			return next(new ErrorHandler(error.message, 500));
		}
	}
);

// Get courses analytics  --Only for admin.
export const getCoursesAnalytics = CacheAsyncError(
	async (req: Request, res: Response, next: NextFunction) => {
		try {
			const courses = await genrateLast12MonthsData(CourseModel);
			res.status(200).json({
				success: true,
				courses,
			});
		} catch (error: any) {
			return next(new ErrorHandler(error.message, 500));
		}
	}
);

// Get orsers analytics  --Only for admin.
export const getOrdersAnalytics = CacheAsyncError(
	async (req: Request, res: Response, next: NextFunction) => {
		try {
			const orders = await genrateLast12MonthsData(OrderModel);
			res.status(200).json({
				success: true,
				orders,
			});
		} catch (error: any) {
			return next(new ErrorHandler(error.message, 500));
		}
	}
);
