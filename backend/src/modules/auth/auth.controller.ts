import { Request, Response } from "express"; // in src/db.ts
import { prisma } from "../../config/db";
import { phoneNumberSchema, verifyOtpSchema } from "./auth.validation";
import { authService } from "./auth.service";

export const authController = {
  test: async (req: Request, res: Response) => {
    res.json({ success: true, message: "test pass" });
  },

  sendOtp: async (req: Request, res: Response) => {
    try {
      const { phone } = req.body;

      const validation = phoneNumberSchema.safeParse(phone);

      if (!validation.success) {
        return res
          .status(400)
          .json({ success: false, error: validation.error });
      }

      authService.sendOtp(validation.data);

      res.json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: "Failed to send OTP" });
    }
  },

  verifyOtp: async (req: Request, res: Response) => {
    try {
      const validation = verifyOtpSchema.safeParse(req.body);

      if (!validation.success) {
        return res
          .status(400)
          .json({ success: false, error: validation.error });
      }

      const { phone, otp, name } = validation.data;

      const result = await authService.verifyOtp(phone, otp, name);

      res.json({
        success: true,
        message: "OTP verified successfully",
        data: result,
      });
    } catch (error: any) {
      console.error(error);
      res.status(400).json({ success: false, message: error.message });
    }
  },

  refreshToken: async (req: Request, res: Response) => {
    // TODO: Implement Service call
    res.json({
      success: true,
      message: "Token refreshed",
      data: { accessToken: "new_token" },
    });
  },

  getMe: async (req: Request, res: Response) => {
    // TODO: Implement Service call
    res.json({ success: true, data: { user: { id: "1", name: "User" } } });
  },
};
