import { create } from "zustand";
import { User } from "../types/auth.types";
import {
  ForgotPasswordFormData,
  LoginFormData,
  RegisterFormData,
  ResetPasswordFormData,
} from "../zod/auth.schema";
import { persist } from "zustand/middleware";

// structure of your store's data.
interface AuthState {
  user: User | null;
  access_token: string | null;
  token_type: string | null;
}

// what you can do with that data.
interface AuthActions {
  login: (payload: LoginFormData) => Promise<void>;
  register: (payload: RegisterFormData) => Promise<void>;
  logout: () => void;
  forgotPassword: (payload: ForgotPasswordFormData) => Promise<void>;
  resetPassword: (payload: ResetPasswordFormData) => Promise<void>;
  //   updateProfile: (data: Partial<User>) => Promise<void>;
  //   changePassword: (
  //     currentPassword: string,
  //     newPassword: string,
  //   ) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

// the store itself, which combines state and actions.
export type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      // Your state and actions
      user: null,
      access_token: "",
      token_type: "",
      login: async (payload) => {
        // Implement your login logic here
      },
      register: async (payload) => {
        // Implement your register logic here
      },
      logout: () => {
        set({ user: null, access_token: "", token_type: "" });
      },
      forgotPassword: async (payload) => {
        // Implement your forgot password logic here
      },
      resetPassword: async (payload) => {
        // Implement your reset password logic here
      },
      deleteAccount: async () => {
        // Implement your delete account logic here
      },
    }),
    {
      name: "hypeauth-store", // unique name for the storage
      // tell zustand what to store
      partialize: (state) => ({
        user: state.user,
        access_token: state.access_token,
        token_type: state.token_type,
      }),
    },
  ),
);

// Derived selector: avoids storing redundant state
export const selectIsAuthenticated = (s: AuthStore): boolean =>
  s.access_token !== null;
