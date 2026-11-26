import Link from "next/link";

export default function Homepage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Hypechain Homepage Section</h1>

      <Link
        href="/signup"
        className="block mt-10 rounded-[6px] bg-[var(--hype-pink)] px-3.5 py-2.5 text-center font-bold"
      >
        Get Started
      </Link>
      <div className="flex flex-row items-center justify-center mt-10">
        <Link
          href="/admin"
          className="block mt-4 rounded-[6px] bg-[var(--hype-blue)] px-3.5 py-2.5 text-center font-bold"
        >
          Admin Dashboard
        </Link>
        <Link
          href="/brand"
          className="block mt-4 rounded-[6px] bg-[var(--hype-blue)] px-3.5 py-2.5 text-center font-bold"
        >
          Brand Dashboard
        </Link>
        <Link
          href="/creator"
          className="block mt-4 rounded-[6px] bg-[var(--hype-blue)] px-3.5 py-2.5 text-center font-bold"
        >
          Creator Dashboard
        </Link>
      </div>
    </div>
  );
}
