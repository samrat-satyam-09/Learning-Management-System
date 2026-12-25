import { NextFunction, Request, Response } from "express";
import { CacheAsyncError } from "../Middleware/CatchAsyncError";
import ErrorHandler from "../utils/ErrorHandler";
import { IOrder } from "../models/order.Model";
import userModel from "../models/user.model";
import CourseModel from "../models/course.model";
import sendMail from "../utils/sendMail";
import NotificationModel from "../models/notification.Model";
import { getAllOrdersService, newOrder } from "../services/order.service";
import { redis } from "../utils/redis";

require("dotenv").config();
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// ================= CREATE ORDER =================
export const createOrder = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { courseId, payment_info } = req.body as IOrder;

      // ✅ 1. Verify Stripe Payment
      if (payment_info && "id" in payment_info) {
        const paymentIntent = await stripe.paymentIntents.retrieve(
          payment_info.id,
        );

        if (paymentIntent.status !== "succeeded") {
          return next(new ErrorHandler("This Payment is not authorized", 400));
        }
      }

      // ✅ 2. Get User
      const user = await userModel.findById(req.user?._id);
      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }

      // ✅ 3. Prevent duplicate purchase (FIXED)
      const alreadyPurchased = user.courses.some(
        (item: any) => item.courseId.toString() === courseId,
      );

      if (alreadyPurchased) {
        return next(
          new ErrorHandler("You have already purchased this course.", 400),
        );
      }

      // ✅ 4. Get Course
      const course = await CourseModel.findById(courseId);
      if (!course) {
        return next(new ErrorHandler("Course not found", 404));
      }

      const data: any = {
        courseId: course._id,
        userId: user._id,
        payment_info,
      };

      // ✅ 5. Prepare Mail Data
      const mailData = {
        order: {
          _id: course._id.toString().slice(0, 6),
          name: course.name,
          price: course.price,
          date: new Date().toLocaleDateString("en-us", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
        },
      };

      // ✅ 6. Send Email (FIXED - using template system)
      try {
        await sendMail({
          email: user.email,
          subject: "Course Purchase Confirmation",
          template: "order-confirmation.ejs",
          data: mailData,
        });
      } catch (error: any) {
        return next(new ErrorHandler(error.message, 500));
      }

      // ✅ 7. Add course to user
      user.courses.push({ courseId: course._id.toString() } as any);

      // ✅ 8. Save user
      await user.save();

      // ✅ 9. Update Redis (FIXED)
      await redis.set(user._id.toString(), JSON.stringify(user.toObject()));

      // ✅ 10. Create Notification
      await NotificationModel.create({
        user: user._id,
        title: "New Order",
        message: `You have a new order from ${course.name}`,
      });

      // ✅ 11. Update Course Purchase Count
      course.purchased += 1;
      await course.save();

      // ✅ 12. Create Order Entry
      newOrder(data, res, next);
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 500));
    }
  },
);

// ================= GET ALL ORDERS =================
export const getAllOrders = CacheAsyncError(
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      getAllOrdersService(res);
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// ================= STRIPE KEY =================
export const sendStripePublishableKey = CacheAsyncError(
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.status(200).json({
        success: true,
        stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// ================= PAYMENT INTENT =================
export const newPayment = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const myPayment = await stripe.paymentIntents.create({
        amount: req.body.amount,
        currency: "usd",
        metadata: {
          company: "GrowthUpSkills",
        },
        automatic_payment_methods: {
          enabled: true,
        },
      });

      res.status(200).json({
        success: true,
        clientSecret: myPayment.client_secret,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 500));
    }
  },
);
