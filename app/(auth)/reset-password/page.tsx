import { Suspense } from "react";
import ResetPasswordStep from '@/features/authentication/components/ResetPasswordPage';

type ResetPasswordRouteProps = {
  searchParams: Promise<{ email?: string | string[] }>;
};

async function ResetPasswordRoute({ searchParams }: ResetPasswordRouteProps) {
  const params = await searchParams;
  const email = typeof params.email === "string" ? params.email : "";

  return <ResetPasswordStep email={email} />;
}

export default function ResetPassword(props: ResetPasswordRouteProps) {
  return (
    <Suspense
      fallback={
        <p className="p-8 text-center text-[var(--hype-muted)]">
          Loading reset details...
        </p>
      }
    >
      <ResetPasswordRoute searchParams={props.searchParams} />
    </Suspense>
  );
}
