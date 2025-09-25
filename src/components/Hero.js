"use client";

import {
  FaGlobe,
  FaBed,
  FaMapMarkerAlt,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative w-full h-[650px]">
      {/* صورة الخلفية */}
      <img
        src="/heroo.jpg"
        alt="RoyalLineHolidays Hero"
        className="w-full h-full object-cover"
      />

      {/* غطاء خفيف */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* مربع البحث */}
      <div className="absolute bottom-[-150px] left-1/2 transform -translate-x-1/2 w-[95%] md:w-[85%] z-20">
        {/* خلفية بألوان هادية */}
        <div className="p-[2px] rounded-2xl bg-gradient-to-r from-blue-300 via-gray-200 to-gray-400 shadow-2xl">
          <div className="backdrop-blur-md bg-white/95 rounded-2xl p-10 grid grid-cols-1 md:grid-cols-6 gap-8">
            
            {/* Nationality */}
            <div className="flex flex-col items-start">
              <label className="flex items-center text-gray-800 font-bold mb-2 gap-2">
                <FaGlobe className="text-blue-500 text-xl animate-bounce" />
                Nationality
              </label>
              <input
                type="text"
                placeholder="Enter nationality"
                className="w-full border-2 border-gray-200 rounded-xl p-3 text-lg font-semibold text-gray-800 shadow-md placeholder-gray-500 focus:outline-none"
              />
            </div>

            {/* Nights */}
            <div className="flex flex-col items-start">
              <label className="flex items-center text-gray-800 font-bold mb-2 gap-2">
                <FaBed className="text-blue-500 text-xl animate-bounce" />
                Nights
              </label>
              <input
                type="number"
                placeholder="Nights"
                className="w-full border-2 border-gray-200 rounded-xl p-3 text-lg font-semibold text-gray-800 shadow-md placeholder-gray-500 focus:outline-none"
              />
            </div>

            {/* Destination */}
            <div className="flex flex-col items-start">
              <label className="flex items-center text-gray-800 font-bold mb-2 gap-2">
                <FaMapMarkerAlt className="text-blue-500 text-xl animate-bounce" />
                Destination
              </label>
              <input
                type="text"
                placeholder="Enter destination"
                className="w-full border-2 border-gray-200 rounded-xl p-3 text-lg font-semibold text-gray-800 shadow-md placeholder-gray-500 focus:outline-none"
              />
            </div>

            {/* Rooms */}
            <div className="flex flex-col items-start">
              <label className="flex items-center text-gray-800 font-bold mb-2 gap-2">
                <FaUsers className="text-blue-500 text-xl animate-bounce" />
                Rooms
              </label>
              <input
                type="number"
                placeholder="Rooms"
                className="w-full border-2 border-gray-200 rounded-xl p-3 text-lg font-semibold text-gray-800 shadow-md placeholder-gray-500 focus:outline-none"
              />
            </div>

            {/* Check In */}
            <div className="flex flex-col items-start">
              <label className="flex items-center text-gray-800 font-bold mb-2 gap-2">
                <FaCalendarAlt className="text-blue-500 text-xl animate-bounce" />
                Check In
              </label>
              <input
                type="date"
                className="w-full border-2 border-gray-200 rounded-xl p-3 text-lg font-semibold text-gray-800 shadow-md focus:outline-none"
              />
            </div>

            {/* Check Out */}
            <div className="flex flex-col items-start">
              <label className="flex items-center text-gray-800 font-bold mb-2 gap-2">
                <FaCalendarAlt className="text-blue-500 text-xl animate-bounce" />
                Check Out
              </label>
              <input
                type="date"
                className="w-full border-2 border-gray-200 rounded-xl p-3 text-lg font-semibold text-gray-800 shadow-md focus:outline-none"
              />
            </div>
          </div>

          {/* زر البحث */}
          <div className="flex justify-center mt-8">
            <button className="bg-blue-500 text-white px-12 py-4 rounded-xl text-xl font-extrabold hover:bg-blue-600 shadow-xl transition transform hover:scale-105">
              Find Your Hotels
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}



