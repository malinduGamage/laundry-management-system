import { prisma } from "../../config/db";
import { generateTokens } from "../../utils/jwt";

export const authService = {
  sendOtp: async (phone: string) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiry

    await prisma.otp.create({
      data: {
        phone,
        otp,
        expiresAt,
        verified: false,
      },
    });
    // TODO: Integrate SMS gateway here. For now, log it.
    console.log(`[OTP-DEV] OTP for ${phone}: ${otp}`);
  },
  verifyOtp: async (phone: string, otp: string, name?: string) => {
    const savedOtp = await prisma.otp.findFirst({
      where: {
        phone,
        otp,
        verified: false,
        expiresAt: { gt: new Date() },
      },
    });

    if (!savedOtp) {
      throw new Error("Invalid or expired OTP");
    }

    await prisma.otp.delete({
      where: { id: savedOtp.id },
    });

    let user = await prisma.user.findUnique({
      where: { phone },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          phone,
          isVerified: true,
          name: name || "User", // Default name if not provided
          role: "CUSTOMER",
        },
      });
    }

    const tokens = generateTokens(user.id, user.role);

    await prisma.refreshToken.create({
      data: {
        token: tokens.refreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      },
    });

    return { user, tokens };
  },
};
