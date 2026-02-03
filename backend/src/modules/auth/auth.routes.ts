import { Router } from "express";
import { authController } from "./auth.controller";

export const authRoutes = Router();

authRoutes.get("/test", authController.test);

// customer auth (OTP-based)
authRoutes.post("/send-otp", authController.sendOtp);
authRoutes.post("/verify", authController.verifyOtp);

// admin / employee auth (password-based)
//authRoutes.post("/login", authController.login);

// token refresh
authRoutes.post("/refresh", authController.refreshToken);

// current user
//authRoutes.get("/me", requireAuth, authController.me);
