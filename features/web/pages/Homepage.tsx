import Link from "next/link";
import HomeHeroSection from "../components/HomeHeroSection";

export default function Homepage() {
  return (
    <div className="min-h-screen bg-[#090909]">
      <HomeHeroSection />
      <div className="flex flex-wrap items-center justify-center gap-4 px-6 py-10">
        <Link
          href="/admin"
          className="rounded-[6px] bg-[#171717] px-3.5 py-2.5 font-bold text-white"
        >
          Admin Dashboard
        </Link>
        <Link
          href="/brand"
          className="rounded-[6px] bg-[#171717] px-3.5 py-2.5 font-bold text-white"
        >
          Brand Dashboard
        </Link>
        <Link
          href="/creator"
          className="rounded-[6px] bg-[#171717] px-3.5 py-2.5 font-bold text-white"
        >
          Creator Dashboard
        </Link>
      </div>
    </div>
  );
}

