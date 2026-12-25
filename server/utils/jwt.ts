require("dotenv").config();
import { Response } from "express";
import { IUsers } from "../models/user.model";
import { redis } from "./redis";

interface ITokenOptions {
  expires: Date;
  maxAge: number;
  httpOnly: boolean;
  sameSite: "lax" | "strict" | "none";
  secure?: boolean;
}

const accessTokenExpire = parseInt(process.env.ACCESS_TOKEN_EXPIRE || "5", 10); 
// default 5 minutes

const refreshTokenExpire = parseInt(process.env.REFRESH_TOKEN_EXPIRE || "3", 10);
// default 3 days

/* ----------------------------------------------
   Access Token Cookie (matches JWT: 5 minutes)
---------------------------------------------- */
export const accessTokenOptions: ITokenOptions = {
  expires: new Date(Date.now() + accessTokenExpire * 60 * 1000), // minutes
  maxAge: accessTokenExpire * 60 * 1000,
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
};

/* ----------------------------------------------
   Refresh Token Cookie (matches JWT: 3 days)
---------------------------------------------- */
export const refreshTokenOptions: ITokenOptions = {
  expires: new Date(
    Date.now() + refreshTokenExpire * 24 * 60 * 60 * 1000
  ), // days
  maxAge: refreshTokenExpire * 24 * 60 * 60 * 1000,
  httpOnly: true,
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  secure: process.env.NODE_ENV === "production",
};

/* ----------------------------------------------
   sendToken() – Final Fixed Version
---------------------------------------------- */
export const sendToken = (
  user: IUsers,
  statusCode: number,
  res: Response
) => {
  const accessToken = user.SignAccessToken(); // 5 min JWT
  const refreshToken = user.SignRefreshToken(); // 3 day JWT

  // Save user session in Redis (5 days)
  redis.set(user.id, JSON.stringify(user), "EX", 5 * 24 * 60 * 60);

  // Send cookies
  res.cookie("access_token", accessToken, accessTokenOptions);
  res.cookie("refresh_token", refreshToken, refreshTokenOptions);

  // Send response
  res.status(statusCode).json({
    success: true,
    message: "User logged in successfully",
    user,
    accessToken,
  });
};
