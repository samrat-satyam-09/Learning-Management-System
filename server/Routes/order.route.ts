import express from "express";
import { authorizeRoles, isAuthenticated } from "../Middleware/auth";
import {
  createOrder,
  getAllOrders,
  newPayment,
  sendStripePublishableKey,
} from "../Controllers/order.controller";
import { updateAccessToken } from "../Controllers/user.controller";

const orderRouter = express.Router();

orderRouter.post(
  "/create-order",
  updateAccessToken,
  isAuthenticated,
  createOrder,
);

orderRouter.get(
  "/get-orders",
  updateAccessToken,
  isAuthenticated,
  authorizeRoles("admin"),
  getAllOrders,
);

orderRouter.get("/payment/stripepublishablekey", sendStripePublishableKey);

orderRouter.post(
  "/payment/process",
  updateAccessToken,
  isAuthenticated,
  newPayment,
);

export default orderRouter;
