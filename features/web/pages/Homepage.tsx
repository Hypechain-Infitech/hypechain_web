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
        </div>
    )
}
