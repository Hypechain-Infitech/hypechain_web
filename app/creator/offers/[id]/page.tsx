import { notFound } from "next/navigation";
import { Suspense } from "react";
import OfferDetails from "@/features/creator/pages/OfferDetails";
import { partnerships, pendingOffer } from "@/features/creator/data/offers";

export function generateStaticParams() { return [pendingOffer, ...partnerships].map((item) => ({ id: item.id })); }

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="p-9 text-sm text-[var(--hype-muted)]" role="status">Loading offer...</div>}>
      <OfferContent params={params} />
    </Suspense>
  );
}

async function OfferContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === pendingOffer.id) return <OfferDetails />;
  const offer = partnerships.find((item) => item.id === id);
  if (!offer) notFound();
  return <OfferDetails acceptedOffer={offer} />;
}
