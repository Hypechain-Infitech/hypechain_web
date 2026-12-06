import z from "zod";

// Login Schema
export const loginSchema = z.object({
  email: z
    .email({
      pattern: z.regexes.email,
      message: "Valid Email Field is required",
    })
    .max(255, "Email must not exceed 255 characters"),

  password: z
    .string()
    .nonempty("Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(24, "Password must not exceed 24 characters"),
});

// Register Schema
export const registerSchema = z
  .object({
    name: z
      .string({ message: "Name field is required" })
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must not exceed 100 characters"),

    role: z
      .string({ message: "Role field is required" })
      .min(2, "Role must be at least 2 characters")
      .max(100, "Role must not exceed 100 characters")
      .regex(
        /^[a-zA-Z\s'-]+$/,
        "Role can only contain letters, spaces, hyphens, and apostrophes",
      ),

    email: z
      .email({
        pattern: z.regexes.email,
        message: "Valid email address is required",
      })
      .max(255, "Email must not exceed 255 characters"),

    password: z
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be at least 8 characters")
      .max(24, "Password must not exceed 24 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^a-zA-Z0-9]/,
        "Password must contain at least one special character",
      ),

    confirm_password: z.string().nonempty("Please confirm your password"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

// Forgot Password Schema
export const forgotPasswordSchema = z.object({
  email: z
    .email({
      pattern: z.regexes.email,
      message: "Valid email address is required",
    })
    .max(255, "Email must not exceed 255 characters"),
});

// Reset Password Schema
export const resetPasswordSchema = z
  .object({
    otp: z
      .string()
      .nonempty("OTP is required")
      .length(6, "OTP must be exactly 6 digits")
      .regex(/^\d+$/, "OTP must contain only digits"),

    email: z
      .email({
        pattern: z.regexes.email,
        message: "Valid email address is required",
      })
      .max(255, "Email must not exceed 255 characters"),

    password: z
      .string()
      .nonempty("Password is required")
      .min(8, "Password must be at least 8 characters")
      .max(24, "Password must not exceed 24 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^a-zA-Z0-9]/,
        "Password must contain at least one special character",
      ),

    confirm_password: z.string().nonempty("Please confirm your password"),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

// Verify Email Schema
export const verifyEmailSchema = z.object({
  otp: z
    .string()
    .nonempty("OTP is required")
    .length(6, "OTP must be exactly 6 digits")
    .regex(/^\d+$/, "OTP must contain only digits"),

  email: z
    .email({
      pattern: z.regexes.email,
      message: "Valid Email Field is required",
    })
    .max(255, "Email must not exceed 255 characters"),
});

// Types inferred from the schemas: single source of truth
export type RegisterFormData = z.infer<typeof registerSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailFormData = z.infer<typeof verifyEmailSchema>;