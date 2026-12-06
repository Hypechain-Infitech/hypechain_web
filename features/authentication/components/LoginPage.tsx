"use client";

import Link from "next/link";
import { socialLinks } from "../constants/socialLinks";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { SubmitErrorHandler, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData, loginSchema } from "@/services/zod/auth.schema";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    mode: "onBlur",
    reValidateMode: "onChange",
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // const onSubmit: SubmitHandler<LoginFormData> = async (values) =>
  //   console.log("Form submitted with values:", values);

  const onSubmit: SubmitHandler<LoginFormData> = async (values) => {
    console.log("✅ Form submitted successfully:", values);
  };

  const onInvalid: SubmitErrorHandler<LoginFormData> = (formErrors) => {
    console.log("❌ Form validation failed:", formErrors);
  };

  return (
    <section
      id="auth"
      className="grid min-h-screen w-full bg-[var(--hype-bg)] text-sm text-[var(--hype-text)] min-[981px]:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="relative hidden overflow-hidden bg-[radial-gradient(circle_at_20%_80%,var(--hype-soft)_0,transparent_34%)] px-[6vw] py-[45px] after:absolute after:top-[90px] after:right-[-180px] after:h-[500px] after:w-[500px] after:rounded-full after:border after:border-[var(--hype-pink)]/25 min-[981px]:block">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-black tracking-[0.09em]"
        >
          <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[var(--hype-pink)] tracking-normal">
            H
          </span>{" "}
          HYPECHAIN
        </Link>
        <div className="relative z-10 mt-[10vh] max-w-[760px]">
          <span className="text-[10px] font-extrabold tracking-[0.17em] text-[var(--hype-muted)]">
            CREATOR VALUE INFRASTRUCTURE
          </span>
          <h1 className="mt-[18px] mb-[25px] text-[clamp(52px,6vw,86px)] leading-[0.96] font-bold tracking-[-0.06em]">
            Influence should be
            <br />
            <em className="text-[var(--hype-pink)] not-italic">measurable.</em>
          </h1>
          <p className="max-w-[600px] text-[17px] leading-[1.65] text-[var(--hype-muted)]">
            Run creator campaigns, connect activity to business outcomes, and
            build a verified record of creator value.
          </p>
          <div className="mt-[52px] flex gap-[45px]">
            <div className="flex flex-col gap-1.5">
              <b className="text-xs">Campaigns</b>
              <small className="text-[10px] text-[var(--hype-muted)]">
                Manage the relationship
              </small>
            </div>
            <div className="flex flex-col gap-1.5">
              <b className="text-xs">HypeTag</b>
              <small className="text-[10px] text-[var(--hype-muted)]">
                Track supported outcomes
              </small>
            </div>
            <div className="flex flex-col gap-1.5">
              <b className="text-xs">Verified Value</b>
              <small className="text-[10px] text-[var(--hype-muted)]">
                Build performance history
              </small>
            </div>
          </div>
        </div>
      </div>
      <div className="grid place-items-center bg-[var(--hype-surface)] p-[35px] min-[981px]:border-l min-[981px]:border-[var(--hype-line)]">
        <div className="w-full max-w-[430px]">
          <Link
            href="/"
            className="mb-10 flex items-center gap-2.5 font-black tracking-[0.09em] min-[981px]:hidden"
          >
            <span className="grid h-[31px] w-[31px] place-items-center rounded-[9px] bg-[var(--hype-pink)] tracking-normal">
              H
            </span>{" "}
            HYPECHAIN
          </Link>
          <h2 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
            Welcome back
          </h2>
          <p className="text-[var(--hype-muted)]">
            Please sign in to your account
          </p>
          {/* <form onSubmit={handleSubmit(onSubmit)} noValidate> */}
          <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
            <label className="my-[13px] block text-[10px] text-[var(--hype-muted)]">
              Email
              <input
                className="mt-[7px] w-full rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 text-sm text-[var(--hype-text)] focus:border-[var(--hype-pink)] focus:outline-none"
                type="email"
                placeholder="your.email@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "signin-email-error" : undefined
                }
                {...register("email")}
              />
            </label>
            {errors.email && (
              <p
                id="signin-email-error"
                role="alert"
                className="text-xs text-red-500"
              >
                {errors.email.message}
              </p>
            )}
            <div className="my-[13px]">
              <label
                htmlFor="signin-password"
                className="block text-[10px] text-[var(--hype-muted)]"
              >
                Password
              </label>
              <div className="relative mt-[7px]">
                <input
                  id="signin-password"
                  className="w-full rounded-[9px] border border-[var(--hype-line)] bg-[var(--hype-surface2)] p-3 pr-11 text-sm text-[var(--hype-text)] focus:border-[var(--hype-pink)] focus:outline-none"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "signin-password-error" : undefined
                  }
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--hype-muted)] hover:text-[var(--hype-text)]"
                  onClick={() => setShowPassword((isVisible) => !isVisible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? (
                    <EyeOff size={16} aria-hidden="true" />
                  ) : (
                    <Eye size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p
                  id="signin-password-error"
                  role="alert"
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.password.message}
                </p>
              )}
            </div>
            <div className="mb-5 text-right">
              <Link
                href="/forgot-password"
                className="text-[var(--hype-pink2)] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              id="enter"
              className="w-full rounded-[9px] bg-[var(--hype-pink)] px-3.5 py-2.5 font-bold text-[var(--hype-text)] transition duration-200 hover:-translate-y-px hover:shadow-[0_8px_26px_color-mix(in_srgb,var(--hype-pink)_18%,transparent)]"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
              <span>→</span>
            </button>
          </form>

          <div className="mt-8 border-t border-[var(--hype-line)] pt-6">
            <p className="mb-4 text-center text-[var(--hype-muted)]">
              Or continue with
            </p>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  disabled
                  title={`${provider.name} sign-in is not available yet`}
                  className={`rounded-[9px] border border-[var(--hype-line)] px-3.5 py-3 text-[var(--hype-text)] transition-colors disabled:cursor-not-allowed ${provider.color}`}
                >
                  {provider.name}
                </button>
              ))}
            </div>
          </div>
          <small className="mt-3.5 block text-center text-[13px] text-[var(--hype-muted)]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-[var(--hype-pink)] hover:underline"
            >
              Register
            </Link>
          </small>
        </div>
      </div>
    </section>
  );
}
