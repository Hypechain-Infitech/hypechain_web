import { Suspense } from "react";
import VerifyEmailPage from "@/features/authentication/components/VerifyEmailPage";

type VerifyEmailRouteProps = {
  searchParams: Promise<{
    email?: string | string[];
    role?: string | string[];
  }>;
};

async function VerifyEmailRoute({ searchParams }: VerifyEmailRouteProps) {
  const params = await searchParams;
  const email = typeof params.email === "string" ? params.email : "";
  const roleParam = typeof params.role === "string" ? params.role : null;
  const role =
    roleParam === "brand" || roleParam === "creator" ? roleParam : null;

  return <VerifyEmailPage email={email} role={role} />;
}

export default function VerifyEmail(props: VerifyEmailRouteProps) {
  return (
    <Suspense
      fallback={
        <p className="p-8 text-center text-[var(--hype-muted)]">
          Loading verification details...
        </p>
      }
    >
      <VerifyEmailRoute searchParams={props.searchParams} />
    </Suspense>
  );
}
