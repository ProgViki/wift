"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Estate<span className="text-emerald-600">Hub</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-medium hover:text-emerald-600">
            Home
          </Link>

          <Link
            href="/properties"
            className="text-sm font-medium hover:text-emerald-600"
          >
            Properties
          </Link>

          <a href="#agents" className="text-sm font-medium hover:text-emerald-600">
            Agents
          </a>

          <a href="#about" className="text-sm font-medium hover:text-emerald-600">
            About
          </a>
        </nav>

        <div className="hidden md:block">
          <button className="rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
            List Property
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl md:hidden"
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="border-t bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-5">
            <Link href="/" onClick={() => setOpen(false)}>
              Home
            </Link>

            <Link href="/properties" onClick={() => setOpen(false)}>
              Properties
            </Link>

            <a href="#agents" onClick={() => setOpen(false)}>
              Agents
            </a>

            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}