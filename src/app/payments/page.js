"use client";

import { useEffect, useState } from "react";
import {
  FaCreditCard,
  FaMoneyBillWave,
  FaCheckCircle,
  FaTimesCircle,
  FaExchangeAlt,
  FaTag,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Payments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/payments")
      .then((res) => res.json())
      .then((data) => setPayments(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <>
      <section className="relative w-full min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative w-full h-[400px]">
          <Navbar />
          <img
            src="/PAY.jpg"
            alt="Payments Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">
              Manage Your Payments
            </h1>
          </div>
        </div>

        {/* Payments Section */}
        <div className="p-10">
          <h3 className="text-3xl font-extrabold mb-8 text-center text-black">
            --- Latest Payments ---
          </h3>

          {payments.length === 0 ? (
            <p className="text-center text-gray-600">No payments found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  {/* Payment Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">
                      ID: #{payment.id}
                    </span>
                    {payment.status === "completed" ? (
                      <FaCheckCircle className="text-green-600 text-2xl" />
                    ) : (
                      <FaTimesCircle className="text-red-600 text-2xl" />
                    )}
                  </div>

                  {/* Payment Info */}
                  <p className="text-lg font-bold text-black mb-2 flex items-center gap-2">
                    <FaTag /> Booking ID: {payment.booking_id}
                  </p>
                  <p className="text-lg text-blue-600 font-bold mb-2 flex items-center gap-2">
                    <FaMoneyBillWave /> Amount: ${payment.amount}
                  </p>
                  <p className="text-gray-700 mb-2 flex items-center gap-2">
                    <FaCreditCard /> Method: {payment.payment_method}
                  </p>
                  <p className="text-gray-700 flex items-center gap-2">
                    <FaExchangeAlt /> Transaction: {payment.transaction}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

