import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteAccountApi,
  forgetPasswordApi,
  getUserProfileApi,
  loginApi,
  logoutApi,
  registerApi,
  resetPasswordApi,
  verifyEmailApi,
} from "../api/auth.api";
import { User } from "../types/auth.types";

// fn keys
export const authQueryKeys = {
  all: ["auth"] as const,
  user: (userId?: number) =>
    [...authQueryKeys.all, "currentUser", userId] as const,
};

/**
 * Mutation: Login a user
 */
export const useLogin = () => {
  return useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      console.log("Login Successfully", data);
    },
    onError: (error) => {
      console.log("Login Failed", error);
    },
  });
};

/**
 * Mutation: Register a user
 */
export const useRegister = () => {
  return useMutation({
    mutationFn: registerApi,
    onSuccess: (data) => {
      console.log("Register Successfully", data);
    },
    onError: (error) => {
      console.log("Register Failed", error);
    },
  });
};

/**
 * Mutation: Logout a user
 */
export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logoutApi,
    onSuccess: (data) => {
      queryClient.clear();
      console.log("Logout Successfully", data);

      // clear auth from zustand
    },
    onError: (error) => {
      console.log("Logout Failed", error);
    },
  });
};

/**
 * Mutation: Forgot Password
 */
export const useForgetPassword = () => {
  return useMutation({
    mutationFn: forgetPasswordApi,
    onSuccess: (data) => {
      console.log("Email Sent Successfully", data);
    },
    onError: (error) => {
      console.log("Email Sent Failure", error);
    },
  });
};

/**
 * Mutation: Reset Password
 */
export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPasswordApi,
    onSuccess: (data) => {
      console.log("Reset Successfully", data);
    },
    onError: (error) => {
      console.log("Reset Failed", error);
    },
  });
};

/**
 * Mutation: Verify Email
 */
export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: verifyEmailApi,
    onSuccess: (data) => {
      console.log("Verification Successfully", data);
    },
    onError: (error) => {
      console.log("Verification Failed", error);
    },
  });
};

/**
 * Mutation: Delete User Account
 */
export const useDeleteAccount = () => {
  return useMutation({
    mutationFn: deleteAccountApi,
    onSuccess: (data) => {
      console.log("Delete Account Successfully", data);
    },
    onError: (error) => {
      console.log("Delete Account Failed", error);
    },
  });
};

/**
 * Mutation: Update User Profile
 */
export const useUpdateProfile = () => {};

/**
 * Query: Get User Profile
 */
export const useGetProfile = (
  userId?: number,
  access_token?: string,
  token_type?: string,
) => {
  return useQuery<User>({
    queryKey: authQueryKeys.user(userId),
    queryFn: getUserProfileApi,
    enabled: !!userId && !!access_token && !!token_type, // fetch when you have access token
    retry: 1,
  });
};
