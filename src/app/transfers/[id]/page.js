"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { FaPlaneDeparture, FaPlaneArrival, FaUser, FaCalendarAlt } from "react-icons/fa";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ReviewCard from "../../../components/ReviewCard"; // ✅ استدعاء الريفيو

export default function TransferDetails() {
  const { id } = useParams();
  const [transfer, setTransfer] = useState(null);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8000/api/transfers/${id}`)
        .then((res) => res.json())
        .then((data) => setTransfer(data))
        .catch((err) => console.error("Error:", err));
    }
  }, [id]);

  if (!transfer) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl font-bold">
        Loading transfer details...
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <section className="w-full min-h-screen bg-gray-50 py-20 px-10">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* صورة */}
          <img
            src={"/Tra.jpg"}
            alt={transfer.type}
            className="w-full h-72 object-cover"
          />

          {/* التفاصيل */}
          <div className="p-8 space-y-6">
            <h1 className="text-3xl font-extrabold text-blue-700 mb-4">
              {transfer.type}
            </h1>
            <p className="text-gray-700 text-lg">{transfer.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                <FaPlaneDeparture className="text-blue-600 text-2xl" />
                From: {transfer.from_location}
              </div>
              <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                <FaPlaneArrival className="text-blue-600 text-2xl" />
                To: {transfer.to_location}
              </div>
              <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                <FaUser className="text-blue-600 text-2xl" />
                Pax: {transfer.pax}
              </div>
              <div className="flex items-center gap-3 text-lg font-semibold text-gray-800">
                <FaCalendarAlt className="text-blue-600 text-2xl" />
                Departure: {transfer.departure_date}
              </div>
            </div>

            <p className="text-2xl font-bold text-green-700 mt-4">
              Price: ${transfer.price}
            </p>

            {/* زرار Book Now */}
            <button className="w-full mt-6 py-4 bg-blue-600 text-white text-lg font-bold rounded-xl hover:bg-blue-700 transition transform hover:scale-105">
              Book Now
            </button>
          </div>
        </div>

        {/* ✅ Reviews Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <ReviewCard transferId={id} />
        </div>
      </section>

      <Footer />
    </>
  );
}


