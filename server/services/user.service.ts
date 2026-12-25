import { Response } from "express";
import userModel from "../models/user.model";
import { redis, isRedisReady } from "./../utils/redis";

// Get user by id
export const getUserById = async (id: string, res: Response) => {
  // Redis available serve from cache
  if (isRedisReady()) {
    const userJson = await redis.get(id);
    if (userJson) {
      return res.status(200).json({
        success: true,
        user: JSON.parse(userJson),
      });
    }
  }

  // Redis down or cache miss fallback to DB
  const user = await userModel.findById(id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  // Redis wapas aa gaya silently cache update karo
  if (isRedisReady()) {
    await redis.set(id, JSON.stringify(user), "EX", 7 * 24 * 60 * 60); // 7 days
  }

  return res.status(200).json({
    success: true,
    user,
  });
};

// Get All users
export const getAllUsersService = async (res: Response) => {
  const users = await userModel.find().sort({ createdAt: -1 });
  res.status(200).json({
    success: true,
    users,
  });
};

// Update user role.
export const updateUserRoleService = async (
  res: Response,
  id: string,
  role: string
) => {
  const user = await userModel.findByIdAndUpdate(id, { role }, { new: true });

  res.status(201).json({
    success: true,
    user,
  });
};
