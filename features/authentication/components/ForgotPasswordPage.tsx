"use client";

import {
  ForgotPasswordFormData,
  forgotPasswordSchema,
} from "@/services/zod/auth.schema";
import { buttonClass, inputClass } from "../constants/SharedCss";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitErrorHandler, SubmitHandler, useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    mode: "onBlur",
    reValidateMode: "onChange",
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit: SubmitHandler<ForgotPasswordFormData> = async (values) => {
    console.log("✅ Form submitted successfully:", values);
    const searchParams = new URLSearchParams({
      email: values.email,
    });
    router.push(`/reset-password?${searchParams.toString()}`);
  };

  const onInvalid: SubmitErrorHandler<ForgotPasswordFormData> = (
    formErrors,
  ) => {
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
          <>
            <h1 className="my-2.5 text-[31px] font-bold tracking-[-0.04em]">
              Forgot your password?
            </h1>
            <p className="text-[var(--hype-muted)]">
              Enter the email address associated with your account to reset your
              password.
            </p>
            <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
              <label className="my-[13px] block text-[10px] text-[var(--hype-muted)]">
                Email
                <input
                  className={inputClass}
                  type="email"
                  placeholder="your.email@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "forgot-password-email-error" : undefined
                  }
                  {...register("email", { required: true })}
                  required
                />
              </label>
              {errors.email && (
                <p
                  id="forgot-password-email-error"
                  className="text-[10px] text-[var(--hype-pink)]"
                >
                  {errors.email.message}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className={buttonClass}
              >
                {isSubmitting ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          </>
          <p className="mt-6 text-center text-[var(--hype-muted)]">
            <Link
              href="/signin"
              className="text-[var(--hype-pink2)] hover:underline"
            >
              <ArrowLeft className="mr-2 inline-block" />
              Back to sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
