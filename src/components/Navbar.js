"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      router.push(`/search?query=${encodeURIComponent(search)}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-4 bg-black/80 backdrop-blur-md shadow-md">
      {/* الشمال: اللوجو + السيرش */}
      <div className="flex items-center space-x-6">
        <div
          className="cursor-pointer leading-tight"
          onClick={() => router.push("/")}
        >
          {/* نص اللوجو باللون الذهبي */}
          <div
            className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(45deg, #ffd000c1, #FFA500)",
              textShadow:
                "2px 2px 6px rgba(0,0,0,0.6), 0px 0px 10px rgba(255, 215, 0, 0.7)",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            RoyalLine
          </div>
          <div
            className="text-2xl md:text-2xl font-semibold tracking-wide bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(45deg, #ffd9009d, #ffa600bc)",
              textShadow:
                "1px 1px 4px rgba(0,0,0,0.5), 0px 0px 6px rgba(255, 215, 0, 0.6)",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            Holidays
          </div>
        </div>

        {/* Search box جنب اللوجو */}
        <form onSubmit={handleSearch} className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-md text-white bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700 text-white text-sm"
          >
            Search
          </button>
        </form>
      </div>

      {/* اليمين: اللينكات + الأزرار */}
      <div className="flex items-center space-x-6">
        <ul className="flex space-x-6 text-white text-base font-semibold translate-y-2">
          <li>
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/activities" className="hover:text-blue-400 transition">
              Activities
            </Link>
          </li>
          <li>
            <Link href="/transfers" className="hover:text-blue-400 transition">
              Transfers
            </Link>
          </li>
          <li>
            <Link href="/bookings" className="hover:text-blue-400 transition">
              Bookings
            </Link>
          </li>
        </ul>

        {/* Sign in / Sign up */}
        <div className="flex space-x-3">
          <Link href="/signin">
            <button className="px-4 py-2 bg-gray-700 rounded-md hover:bg-gray-600 text-white text-sm">
              Sign in
            </button>
          </Link>
          <Link href="/signup">
            <button className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700 text-white text-sm">
              Sign up
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}








