import { api } from "@/lib/axios";
import { AuthResponse, User } from "../types/auth.types";
import {
  ForgotPasswordFormData,
  LoginFormData,
  RegisterFormData,
  ResetPasswordFormData,
  VerifyEmailFormData,
} from "../zod/auth.schema";

// Login Api
export const loginApi = async (
  payload: LoginFormData,
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/api/login", payload);
  return response.data;
};

// Register Api
export const registerApi = async (
  payload: RegisterFormData,
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/api/register", payload);
  return response.data;
};

// Logout Api
export const logoutApi = async (): Promise<void> => {
  await api.post("/api/logout"); // no api dummy
};

// Forgot Password Api
export const forgetPasswordApi = async (
  payload: ForgotPasswordFormData,
): Promise<void> => {
  await api.post("/api/forgot-password", payload);
};

// Reset Password Api
export const resetPasswordApi = async (
  payload: ResetPasswordFormData,
): Promise<void> => {
  await api.post("/api/reset-password", payload);
};

// Verify Email Api
export const verifyEmailApi = async (
  payload: VerifyEmailFormData,
): Promise<void> => {
  await api.post("/api/verify-otp", payload);
};

// Get User Profile Api
export const getUserProfileApi = async (): Promise<User> => {
  const response = await api.get<User>("/api/me");
  return response.data;
};

// Update User Profile Api
export const updateUserProfileApi = async () => {};

// Delete Account Api
export const deleteAccountApi = async (): Promise<void> => {
  await api.delete("/api/me");
};
