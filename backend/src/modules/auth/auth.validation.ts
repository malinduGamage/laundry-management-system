import { z } from "zod";

export const phoneNumberSchema = z
  .string()
  .trim()
  .transform((val) => {
    if (val.startsWith("0")) return `+94${val.slice(1)}`;
    if (!val.startsWith("+")) return `+94${val}`;
    return val;
  })
  .pipe(
    z.string().regex(/^\+94[1-9]\d{8}$/, {
      message: "Invalid phone number",
    }),
  );

export const verifyOtpSchema = z.object({
  phone: phoneNumberSchema,
  otp: z.string().length(6, "OTP must be 6 digits"),
  name: z.string().nonempty(">3 characters"),
});
