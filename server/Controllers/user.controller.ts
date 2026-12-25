require("dotenv").config();
import { Request, Response, NextFunction } from "express";
import userModel, { IUsers } from "../models/user.model";
import ErrorHandler from "../utils/ErrorHandler";
import { CacheAsyncError } from "../Middleware/CatchAsyncError";
import jwt, { JwtPayload, Secret } from "jsonwebtoken";
import ejs from "ejs";
import path from "path";
import sendMail from "../utils/sendMail";
import { sendToken } from "../utils/jwt";
import { redis, isRedisReady } from "../utils/redis";
import {
  getAllUsersService,
  getUserById,
  updateUserRoleService,
} from "../services/user.service";
import { accessTokenOptions, refreshTokenOptions } from "../utils/jwt";
import cloudinary from "cloudinary";

// User Registration...
interface IRegistrationBody {
  name: string;
  email: string;
  password: string;
  avatar?: string;
}

export const registrationUser = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;
      const isEmailExist = await userModel.findOne({ email });
      if (isEmailExist) {
        return next(new ErrorHandler("Email already exist", 400));
      }

      const user: IRegistrationBody = {
        name,
        email,
        password,
      };

      const activationToken = createActivationToken(user);
      const activationCode = activationToken.activationCode;
      const data = {
        user: { name: user.name },
        activationCode,
      };
      const html = await ejs.renderFile(
        path.join(__dirname, "../mails/activation-mail.ejs"),
        data,
      );
      try {
        await sendMail({
          email: user.email,
          subject: "Account Activation",
          template: "activation-mail.ejs",
          data,
        });

        res.status(201).json({
          success: true,
          message: `Please check your email: ${user.email} to activate your account`,
          activationToken: activationToken.token,
        });
      } catch (error: any) {
        return next(new ErrorHandler(error.message, 400));
      }
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

interface IActivationToken {
  token: string;
  activationCode: string;
}

export const createActivationToken = (user: any): IActivationToken => {
  const activationCode = Math.floor(1000 + Math.random() * 9000).toString();
  const token = jwt.sign(
    {
      user,
      activationCode,
    },
    process.env.ACTIVATION_SECRET_KEY as Secret,
    {
      expiresIn: "5m",
    },
  );
  return { token, activationCode };
};

// Activate user...
interface IActivationRequest {
  activation_token: string;
  activation_code: string;
}

export const activateUser = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { activation_token, activation_code } =
        req.body as IActivationRequest;

      const newUser: { user: IUsers; activationCode: string } = jwt.verify(
        activation_token,
        process.env.ACTIVATION_SECRET_KEY as string,
      ) as { user: IUsers; activationCode: string };

      if (newUser.activationCode !== activation_code) {
        return next(new ErrorHandler("Invalid Activation Code", 400));
      }
      const { name, email, password } = newUser.user;

      const userExist = await userModel.findOne({ email });
      if (userExist) {
        return next(new ErrorHandler("This User is already exist", 400));
      }
      const user = await userModel.create({
        name,
        email,
        password,
      });
      res.status(201).json({
        success: true,
        message: "User created successfully",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Login user...
interface ILoginRequest {
  email: string;
  password: string;
}

export const loginUser = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body as ILoginRequest;

      if (!email || !password) {
        return next(new ErrorHandler("Email and Password is required", 400));
      }
      const user = await userModel.findOne({ email }).select("+password");
      if (!user) {
        return next(new ErrorHandler("Invalid Email or Password", 400));
      }
      const isPasswordMatch = await user.comparePassword(password);

      if (!isPasswordMatch) {
        return next(new ErrorHandler("Invalid Email or Password", 400));
      }

      sendToken(user, 200, res);
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Logout User...
export const logoutUser = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.cookie("access_token", "", { maxAge: 1 });
      res.cookie("refresh_token", "", { maxAge: 1 });
      const userId = req.user?._id || "";

      // ✅ Only delete from Redis if it's available
      if (isRedisReady()) {
        await redis.del(userId);
      }

      res.status(200).json({
        success: true,
        message: "User logged out successfully",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Update Access Token
export const updateAccessToken = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refresh_token = req.cookies.refresh_token as string;

      if (!refresh_token) {
        return next(
          new ErrorHandler("Please login to access this resource", 401),
        );
      }

      let decoded: JwtPayload;
      try {
        decoded = jwt.verify(
          refresh_token,
          process.env.REFRESH_TOKEN as string,
        ) as JwtPayload;
      } catch (err) {
        return next(
          new ErrorHandler("Refresh token expired. Please login again", 401),
        );
      }

      let user: any = null;

      // Redis available → load from cache
      if (isRedisReady()) {
        const session = await redis.get(decoded.id as string);
        if (session) user = JSON.parse(session);
      }

      // Redis miss → fallback to DB
      if (!user) {
        user = await userModel.findById(decoded.id);
        if (!user) {
          return next(
            new ErrorHandler("Session expired. Please login again", 401),
          );
        }
      }

      const accessToken = jwt.sign(
        { id: user._id },
        process.env.ACCESS_TOKEN as string,
        { expiresIn: "5m" },
      );

      const refreshToken = jwt.sign(
        { id: user._id },
        process.env.REFRESH_TOKEN as string,
        { expiresIn: "3d" },
      );

      // req.user set karo taaki next middleware use kar sake
      req.user = user;

      res.cookie("access_token", accessToken, accessTokenOptions);
      res.cookie("refresh_token", refreshToken, refreshTokenOptions);

      // Redis session update
      if (isRedisReady()) {
        await redis.set(
          String(user._id),
          JSON.stringify(user),
          "EX",
          5 * 24 * 60 * 60, // 5 days
        );
      }

      // ✅ next() call karo — isAuthenticated se call hua hai toh original request continue hogi
      //    direct route se call hua hai toh bhi kaam karega
      next();
    } catch (error: any) {
      return next(
        new ErrorHandler("Please login to access this resource", 401),
      );
    }
  },
);

// Get user info...
export const getUserInfo = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?._id;
      getUserById(userId, res);
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

interface ISocialAuthBody {
  email: string;
  name: string;
  avatar: string;
}

// Social Authentication
export const socialAuth = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, name, avatar } = req.body as ISocialAuthBody;
      const user = await userModel.findOne({ email });
      if (!user) {
        const newUser = await userModel.create({ email, name, avatar });
        sendToken(newUser, 201, res);
      } else {
        sendToken(user, 200, res);
      }
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Update User Information
interface IUpdateUserInfo {
  name?: string;
  email?: string;
}

export const updateUserInfo = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email } = req.body as IUpdateUserInfo;
      const userId = req.user?._id;
      const user = await userModel.findById(userId);

      if (name && user) {
        user.name = name;
      }
      await user?.save();

      // ✅ Only update Redis if available
      if (isRedisReady()) {
        await redis.set(userId, JSON.stringify(user));
      }

      res.status(200).json({
        success: true,
        message: "User information updated successfully",
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Update user password
interface IUpdatePassword {
  currentPassword: string;
  newPassword: string;
}

export const updatePassword = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { currentPassword, newPassword } = req.body as IUpdatePassword;
      const user = await userModel.findById(req.user?._id).select("+password");

      if (!currentPassword || !newPassword) {
        return next(
          new ErrorHandler("Please enter current and new Password", 400),
        );
      }
      if (currentPassword === newPassword) {
        return next(
          new ErrorHandler(
            "New password should not be same as current password",
            400,
          ),
        );
      }

      if (user?.password === undefined) {
        return next(new ErrorHandler("Invalid user", 400));
      }

      const isPasswordMatch = await user?.comparePassword(currentPassword);
      if (!isPasswordMatch) {
        return next(new ErrorHandler("Invalid current password", 400));
      }
      user.password = newPassword;
      await user.save();

      // ✅ Only update Redis if available
      if (isRedisReady()) {
        await redis.set(req.user?._id, JSON.stringify(user));
      }

      res.status(200).json({
        success: true,
        message: "User password updated successfully",
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Update profile picture
interface IUsersProfilePicture {
  avatar: string;
}

export const updateProfilePicture = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { avatar } = req.body as IUsersProfilePicture;

      const userId = req.user._id;

      const user = await userModel.findById(userId);

      if (avatar && user) {
        if (user?.avatar.public_id) {
          await cloudinary.v2.uploader.destroy(user.avatar.public_id);

          const myCloud = await cloudinary.v2.uploader.upload(avatar, {
            folder: "avatars",
            width: 200,
            height: 200,
            crop: "fill",
          });
          user.avatar = {
            public_id: myCloud.public_id,
            url: myCloud.secure_url,
          };
        } else {
          const myCloud = await cloudinary.v2.uploader.upload(avatar, {
            folder: "avatars",
            width: 200,
            height: 200,
            crop: "fill",
          });
          user.avatar = {
            public_id: myCloud.public_id,
            url: myCloud.secure_url,
          };
        }
      }
      await user?.save();

      // ✅ Only update Redis if available
      if (isRedisReady()) {
        await redis.set(userId, JSON.stringify(user));
      }

      res.status(200).json({
        success: true,
        message: "User profile picture updated successfully",
        user,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Get all users only for admin.
export const getAllUsers = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      getAllUsersService(res);
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Update user role ---Only admin can do this.
export const updateUserRole = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, role } = req.body;
      const isUserExist = await userModel.findOne({ email });
      if (isUserExist) {
        const id = isUserExist._id;
        updateUserRoleService(res, id, role);
      } else {
        res.status(400).json({
          success: false,
          message: "User not found",
        });
      }
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);

// Delete User ---Only admin can do this.
export const deleteUser = CacheAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const user = await userModel.findById(id);

      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }
      await user.deleteOne({ id });

      // ✅ Only delete from Redis if available
      if (isRedisReady()) {
        await redis.del(id);
      }

      res.status(200).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  },
);
