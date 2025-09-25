"use client";

import { useState } from "react";

export default function HeroSearch() {
  const [destination, setDestination] = useState("");
  const [pax, setPax] = useState(1);
  const [checkIn, setCheckIn] = useState("");

  return (
    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-[90%] max-w-3xl bg-white bg-opacity-90 rounded-lg p-6 shadow-lg z-20">
      <h2 className="text-xl font-medium mb-4">Find Your Tour</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        {/* Destination select/input */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold">Destination</label>
          <input
            type="text"
            placeholder="Enter destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="border rounded-md px-3 py-2 outline-none"
          />
        </div>

        {/* Number of Pax */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold">No. of Pax</label>
          <select
            value={pax}
            onChange={(e) => setPax(e.target.value)}
            className="border rounded-md px-3 py-2 outline-none"
          >
            <option value={1}>1 Adult</option>
            <option value={2}>2 Adults</option>
            <option value={3}>3 Adults</option>
            <option value={4}>4 Adults</option>
            {/* ممكن تزود حسب اللي محتاجه */}
          </select>
        </div>

        {/* Check-in Date */}
        <div className="flex flex-col">
          <label className="text-sm font-semibold">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="border rounded-md px-3 py-2 outline-none"
          />
        </div>
      </div>

      <div className="mt-6 text-center">
        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition">
          Search Tours
        </button>
      </div>
    </div>
  );
}
