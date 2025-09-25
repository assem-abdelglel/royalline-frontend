"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaUser,
  FaCalendarAlt,
  FaTimesCircle,
  FaCheckCircle,
  FaHiking,
  FaHeadset,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Activities() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/activities")
      .then((res) => res.json())
      .then((data) => setActivities(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <>
      <section className="relative w-full min-h-screen bg-gray-50">
        {/* Hero section */}
        <div className="relative w-full h-[550px]">
          <Navbar />

          <img
            src="/AS.jpg"
            alt="Activities Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>

          {/* مربع البحث */}
          <div className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[95%] md:w-[75%] z-20">
            <div className="p-[2px] rounded-2xl bg-gradient-to-r from-blue-500 to-gray-400 shadow-2xl">
              <div className="backdrop-blur-md bg-white/90 text-black rounded-2xl p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex items-center border rounded-lg p-3 gap-2 shadow-sm bg-white/90">
                  <FaMapMarkerAlt className="text-blue-600 text-xl" />
                  <input
                    type="text"
                    placeholder="Destination"
                    className="flex-1 outline-none text-lg font-medium bg-transparent"
                  />
                </div>
                <div className="flex items-center border rounded-lg p-3 gap-2 shadow-sm bg-white/90">
                  <FaUser className="text-blue-600 text-xl" />
                  <select className="flex-1 outline-none text-lg font-medium bg-transparent">
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>3 Adults</option>
                  </select>
                </div>
                <div className="flex items-center border rounded-lg p-3 gap-2 shadow-sm bg-white/90">
                  <FaCalendarAlt className="text-blue-600 text-xl" />
                  <input
                    type="date"
                    className="flex-1 outline-none text-lg font-medium bg-transparent"
                  />
                </div>

                {/* زرارين */}
                <div className="flex gap-4">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-md hover:scale-105">
                    Transfers
                  </button>
                  <button className="flex-1 bg-gray-600 text-white px-4 py-3 rounded-lg text-lg font-semibold hover:bg-gray-700 transition shadow-md hover:scale-105">
                    Bookings
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* عرض الأنشطة */}
        <div className="relative z-10 pt-64 p-10">
          <h3 className="text-3xl font-extrabold mb-8 text-center text-black">
            --- Popular Activities ---
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="bg-white border border-gray-200 shadow-xl rounded-2xl overflow-hidden hover:shadow-3xl transition transform hover:-translate-y-2"
              >
                <img
                  src={"/simone.jpg"}
                  alt={activity.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6 flex flex-col h-full">
                  <div>
                    <h4 className="text-xl font-bold text-black mb-3">
                      {activity.name}
                    </h4>
                    <p className="text-base text-gray-900 font-medium mb-3">
                      {activity.description}
                    </p>
                    <p className="text-lg font-bold text-blue-700">
                      Price: ${activity.price}
                    </p>
                  </div>

                  <Link
                    href={`/activities/${activity.id}`}
                    className="mt-4 w-full text-center bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extra Section */}
        <section className="w-full bg-gray-100 py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-800 mb-4">
              Search, Compare and Book Perfect Tours Around the World.
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed font-medium border-l-4 border-blue-500 pl-4">
              Discover the world's largest collection of tours and package
              activities. Find cheap tours, things to do, activities and
              attractions tickets quickly and easily.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="flex items-start gap-4">
              <FaTimesCircle className="text-blue-600 text-3xl animate-bounce" />
              <div>
                <h3 className="text-xl font-bold text-black mb-1">
                  Free Cancellation
                </h3>
                <p className="text-gray-600">
                  You’re in control with our payment flexibility services to
                  ease booking.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaCheckCircle className="text-green-600 text-3xl animate-bounce" />
              <div>
                <h3 className="text-xl font-bold text-black mb-1">
                  Quality Guaranteed
                </h3>
                <p className="text-gray-600">
                  Luxurious treatment to provide a total VIP experience.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaHiking className="text-orange-600 text-3xl animate-bounce" />
              <div>
                <h3 className="text-xl font-bold text-black mb-1">
                  Memorable Adventures
                </h3>
                <p className="text-gray-600">
                  Book your tour and activities to enjoy a remarkable time in
                  your trip.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <FaHeadset className="text-purple-600 text-3xl animate-bounce" />
              <div>
                <h3 className="text-xl font-bold text-black mb-1">
                  Customer Support
                </h3>
                <p className="text-gray-600">
                  Change of plans? We are here to help you and answer your
                  inquiries 24/7.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>
      <Footer />
    </>
  );
}






