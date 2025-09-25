"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaUser,
  FaCalendarAlt,
  FaPlaneDeparture,
  FaPlaneArrival,
  FaCarSide,
  FaHandshake,
  FaHeadset,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import useAuth from "../../hooks/useAuth";

export default function Transfers() {
  useAuth();

  const [transfers, setTransfers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:8000/api/transfers", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setTransfers(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <>
      <section className="relative w-full min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative w-full h-[550px]">
          <Navbar />

          <img
            src="/CA.jpg"
            alt="Transfers Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Search Box */}
          <div className="absolute bottom-[-170px] left-1/2 transform -translate-x-1/2 w-[95%] md:w-[80%] z-20">
            <div className="rounded-2xl bg-gradient-to-r from-blue-500 to-gray-600 shadow-2xl p-[2px]">
              <div className="bg-white/95 rounded-2xl p-8 grid grid-cols-1 md:grid-cols-6 gap-6">
                {/* From */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">From</label>
                  <div className="flex items-center border-2 border-gray-300 rounded-xl p-3 gap-3 shadow-md hover:shadow-xl transition">
                    <FaPlaneDeparture className="text-blue-600 text-2xl animate-bounce" />
                    <input
                      type="text"
                      placeholder="Enter destination"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                    />
                  </div>
                </div>

                {/* To */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">To</label>
                  <div className="flex items-center border-2 border-gray-300 rounded-xl p-3 gap-3 shadow-md hover:shadow-xl transition">
                    <FaPlaneArrival className="text-blue-600 text-2xl animate-bounce" />
                    <input
                      type="text"
                      placeholder="Enter destination"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                    />
                  </div>
                </div>

                {/* Pax */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">No. of Pax</label>
                  <div className="flex items-center border-2 border-gray-300 rounded-xl p-3 gap-3 shadow-md hover:shadow-xl transition">
                    <FaUser className="text-blue-600 text-2xl animate-bounce" />
                    <select className="flex-1 outline-none text-lg font-bold bg-transparent text-black">
                      <option>1 Adult</option>
                      <option>2 Adults</option>
                      <option>3 Adults</option>
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Departure</label>
                  <div className="flex items-center border-2 border-gray-300 rounded-xl p-3 gap-3 shadow-md hover:shadow-xl transition">
                    <FaCalendarAlt className="text-blue-600 text-2xl animate-bounce" />
                    <input
                      type="date"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                    />
                  </div>
                </div>

                {/* Trip Type */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Trip Type</label>
                  <select className="p-3 border-2 border-gray-300 rounded-xl font-bold text-lg text-black shadow-md hover:shadow-xl transition">
                    <option>One-way</option>
                    <option>Round-trip</option>
                  </select>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <button className="bg-blue-600 text-white w-full py-4 rounded-xl text-lg font-extrabold hover:bg-blue-700 shadow-lg transition">
                    Find Your Transfer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Book with Confidence + Most Popular Airport */}
        <div className="pt-64 px-10 text-center">
          <h2 className="text-4xl font-extrabold text-black mb-2">
            ---Book with Confidence---
          </h2>
          <p className="text-lg font-semibold text-gray-700 mb-12">
            Most Popular Airport Transfers
          </p>

          {/* API Results */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
            {transfers.map((transfer) => (
              <div
                key={transfer.id}
                className="bg-white shadow-md rounded-xl p-6 hover:scale-105 transition flex flex-col justify-between"
              >
                <h4 className="text-xl font-bold text-black mb-2">
                  {transfer.from_location} → {transfer.to_location}
                </h4>
                <p className="text-gray-700 mb-1">Type: {transfer.type}</p>
                <p className="text-gray-700 mb-1">{transfer.description}</p>
                <p className="text-gray-700 mb-1">Pax: {transfer.pax}</p>
                <p className="text-gray-700 mb-1">
                  Date: {transfer.departure_date}
                </p>
                <p className="text-blue-700 font-bold text-lg">
                  Price: ${transfer.price}
                </p>

                {/* زرار View Details */}
                <Link
                  href={`/transfers/${transfer.id}`}
                  className="mt-4 block text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>

          {/* Book your transfer big text */}
          <p className="text-center text-2xl font-bold text-gray-900 mb-16 max-w-4xl mx-auto">
            Book your transfer from and to the airport or your private rides
            with our reliable and affordable services.
          </p>

          {/* Four Feature Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="p-6 bg-white shadow-xl rounded-2xl hover:scale-105 transition transform">
              <FaCarSide className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-bold mb-3 text-black">Door-to-Door</h4>
              <p className="text-gray-700">
                From the airport directly to your destination.
              </p>
            </div>
            <div className="p-6 bg-white shadow-xl rounded-2xl hover:scale-105 transition transform">
              <FaCarSide className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-bold mb-3 text-black">
                Private Transfers
              </h4>
              <p className="text-gray-700">
                Enjoy your exclusive ride with full privacy.
              </p>
            </div>
            <div className="p-6 bg-white shadow-xl rounded-2xl hover:scale-105 transition transform">
              <FaHandshake className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-bold mb-3 text-black">Meet & Greet</h4>
              <p className="text-gray-700">
                Our driver will meet you in the arrivals hall.
              </p>
            </div>
            <div className="p-6 bg-white shadow-xl rounded-2xl hover:scale-105 transition transform">
              <FaHeadset className="text-blue-600 text-4xl mb-4 mx-auto" />
              <h4 className="text-xl font-bold mb-3 text-black">24/7 Support</h4>
              <p className="text-gray-700">
                We are here to help before, during and after your trip.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

