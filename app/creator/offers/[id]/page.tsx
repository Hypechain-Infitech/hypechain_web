import { notFound } from "next/navigation";
import OfferDetails from "@/features/creator/pages/OfferDetails";
import { partnerships, pendingOffer } from "@/features/creator/data/offers";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id === pendingOffer.id) return <OfferDetails />;
  const offer = partnerships.find((item) => item.id === id);
  if (!offer) notFound();
  return <OfferDetails acceptedOffer={offer} />;
}
