import express from "express";
import {
  activateUser,
  deleteUser,
  getAllUsers,
  getUserInfo,
  loginUser,
  logoutUser,
  registrationUser,
  socialAuth,
  updateAccessToken,
  updatePassword,
  updateProfilePicture,
  updateUserInfo,
  updateUserRole,
} from "../Controllers/user.controller";
import { authorizeRoles, isAuthenticated } from "../Middleware/auth";

const UserRouter = express.Router();

// Public Routes
UserRouter.post("/registration", registrationUser);
UserRouter.post("/activate-user", activateUser);
UserRouter.post("/login", loginUser);
UserRouter.post("/social-auth", socialAuth);

// /refresh — direct call pe JSON response bhejo
UserRouter.get("/refresh", updateAccessToken, (req: any, res: any) => {
  res.status(200).json({
    success: true,
    message: "Access token refreshed",
    accessToken: req.cookies.access_token,
  });
});

// Protected Routes
UserRouter.get("/logout", isAuthenticated, logoutUser);
UserRouter.get("/me", isAuthenticated, getUserInfo);
UserRouter.put("/update-user-info", isAuthenticated, updateUserInfo);
UserRouter.put("/update-user-password", isAuthenticated, updatePassword);
UserRouter.put("/update-user-avatar", isAuthenticated, updateProfilePicture);

// Admin Routes
UserRouter.get("/get-users", isAuthenticated, authorizeRoles("admin"), getAllUsers);
UserRouter.put("/update-user", isAuthenticated, authorizeRoles("admin"), updateUserRole);
UserRouter.delete("/delete-user/:id", isAuthenticated, authorizeRoles("admin"), deleteUser);

export default UserRouter;
