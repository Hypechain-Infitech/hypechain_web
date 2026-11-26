import NewSubmissionPage from "@/features/creator/pages/NewSubmissionPage";

export default async function Page({ searchParams }: { searchParams: Promise<{ submission?: string | string[] }> }) {
  const { submission } = await searchParams;
  return <NewSubmissionPage submissionId={typeof submission === "string" ? submission : undefined} />;
}
