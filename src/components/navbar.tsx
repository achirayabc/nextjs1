"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-pink-500 text-white px-6 py-4 shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">TCAS Portfolio</h1>
        <div className="space-x-4">
          
          <Link
            href="/add-portfolio"
            className="bg-white text-pink-600 px-3 py-2 rounded hover:bg-pink-100 transition"
          >
            Portfolio From
          </Link>
          <Link
            href="/"
            className="hover:bg-pink-600 px-3 py-2 rounded transition"
          >
            สำหรับอาจารย์
          </Link>
        </div>
      </div>
    </nav>
  );
}
