import { Response } from "express";
import { CacheAsyncError } from "../Middleware/CatchAsyncError";
import OrderModel from "../models/order.Model";

// Create new order
export const newOrder = CacheAsyncError(async (data: any, res: Response) => {
	const order = await OrderModel.create(data);
	res.status(201).json({
		success: true,
		message: "Order created successfully",
		order,
	});
});

// Get All orders
export const getAllOrdersService = async (res: Response) => {
	const orders = await OrderModel.find().sort({ createdAt: -1 });
	res.status(200).json({
		success: true,
		orders,
	});
};
