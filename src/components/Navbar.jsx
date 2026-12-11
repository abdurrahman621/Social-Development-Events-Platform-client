
import Link from "next/link";
import { Button } from "@heroui/react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-emerald-700">
          Social<span className="text-gray-900">Connect.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-emerald-700">
            Home
          </Link>

          <Link href="/upcoming-events" className="text-sm font-medium text-gray-700 hover:text-emerald-700">
            Upcoming Events
          </Link>
        </div>

        {/* Authentication */}
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="tertiary">
              Login
            </Button>
          </Link>

          <Link href="/register">
            <Button className="bg-emerald-700 text-white">
              Get Started
            </Button>
          </Link>
        </div>

      </nav>
    </header>
  );
}
